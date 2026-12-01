/*
 * praytimes.js — Local prayer-time calculation engine.
 *
 * A clean-room implementation of the standard astronomical method used by
 * PrayTimes-style calculators: solar declination + equation of time give the
 * sun's position; hour-angle geometry then yields each prayer time for a
 * given date, latitude, longitude and timezone. No network, no dependencies.
 *
 * Exposes: window.PrayerCalc = { METHODS, compute, qiblaBearing, tzOffsetHours }
 */
(function (global) {
  'use strict';

  /* ---------------- degree-based math helpers ---------------- */
  var D = Math.PI / 180;
  function sin(d) { return Math.sin(d * D); }
  function cos(d) { return Math.cos(d * D); }
  function tan(d) { return Math.tan(d * D); }
  function asin(x) { return Math.asin(x) / D; }
  function acos(x) { return Math.acos(x) / D; }
  function atan2(y, x) { return Math.atan2(y, x) / D; }
  function fixAngle(a) { a = a % 360; return a < 0 ? a + 360 : a; }
  function fixHour(h) { h = h % 24; return h < 0 ? h + 24 : h; }

  /* ---------------- Julian date ---------------- */
  function julian(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    var A = Math.floor(year / 100);
    var B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) +
           Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  /* ---------------- Sun position ---------------- */
  // Returns { declination (deg), equationOfTime (hours) } for a Julian date.
  function sunPosition(jd) {
    var d = jd - 2451545.0;                       // days since J2000.0
    var g = fixAngle(357.529 + 0.98560028 * d);    // mean anomaly
    var q = fixAngle(280.459 + 0.98564736 * d);    // mean longitude
    var L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g)); // ecliptic longitude
    var e = 23.439 - 0.00000036 * d;               // obliquity
    var RA = atan2(cos(e) * sin(L), cos(L)) / 15;  // right ascension (hours)
    var decl = asin(sin(e) * sin(L));              // declination (deg)
    var eqt = q / 15 - fixHour(RA);                // equation of time (hours)
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    return { declination: decl, equationOfTime: eqt };
  }

  /* ---------------- Calculation methods ----------------
   * fajr / isha: sun depression angle in degrees, or { minutes: n } for
   * interval-based Isha (Umm Al-Qura: 90 minutes after Maghrib).          */
  var METHODS = {
    MWL:     { label: 'Muslim World League',              fajr: 18,   isha: 17 },
    ISNA:    { label: 'ISNA — North America',             fajr: 15,   isha: 15 },
    EGYPT:   { label: 'Egyptian General Authority',       fajr: 19.5, isha: 17.5 },
    MAKKAH:  { label: 'Umm Al-Qura — Makkah',             fajr: 18.5, isha: { minutes: 90 } },
    KARACHI: { label: 'Univ. of Islamic Sciences, Karachi', fajr: 18, isha: 18 },
    DIYANET: { label: 'Diyanet — Turkey',                 fajr: 18,   isha: 17 },
    MOON:    { label: 'Moonsighting Committee',           fajr: 18,   isha: 18 }
  };

  /* ---------------- Core computation ---------------- */

  // Hour-angle (in hours) for the sun reaching `angle` degrees below horizon.
  function hourAngle(angle, lat, decl) {
    var num = -sin(angle) - sin(lat) * sin(decl);
    var den = cos(lat) * cos(decl);
    var x = num / den;
    if (x < -1 || x > 1) return NaN; // sun never reaches this angle today
    return acos(x) / 15;
  }

  // Time (hours) when the sun is `angle` below horizon, before/after midday.
  function sunAngleTime(angle, lat, decl, midDay, before) {
    var ha = hourAngle(angle, lat, decl);
    if (isNaN(ha)) return NaN;
    return before ? midDay - ha : midDay + ha;
  }

  // Asr: sun altitude whose shadow factor = `factor` (1 = Shafi'i, 2 = Hanafi).
  // The sun is ABOVE the horizon at Asr, so its "depression angle" is negative:
  // depression = -altitude, where tan(altitude) = 1 / (factor + tan(|lat-decl|)).
  function asrTime(factor, lat, decl, midDay) {
    var altitude = Math.atan(1 / (factor + tan(Math.abs(lat - decl)))) / D;
    return sunAngleTime(-altitude, lat, decl, midDay, false);
  }

  // Angle-based portion of the night (high-latitude fallback).
  function nightPortion(angle, night) { return night * angle / 60; }

  /*
   * compute({ year, month, day, lat, lng, tzOffset, method, asrFactor })
   * tzOffset: hours east of UTC in effect on that date at that place.
   * Returns { fajr, sunrise, dhuhr, asr, maghrib, isha } as minutes since
   * local midnight (floats), or null entries where undefined.
   */
  function compute(opts) {
    var method = METHODS[opts.method] || METHODS.MWL;
    var lat = opts.lat, lng = opts.lng, tz = opts.tzOffset;
    var jd = julian(opts.year, opts.month, opts.day) - lng / (15 * 24);

    var times = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };

    // Two refinement passes: recompute sun position at each event's time.
    for (var iter = 0; iter < 2; iter++) {
      var t = {};
      for (var k in times) t[k] = times[k] / 24;
      var sun = sunPosition(jd + t.dhuhr);
      var midDay = fixHour(12 - sun.equationOfTime);

      var fajr = sunAngleTime(method.fajr, lat, sunPosition(jd + t.fajr).declination,
                              fixHour(12 - sunPosition(jd + t.fajr).equationOfTime), true);
      var sunrise = sunAngleTime(0.833, lat, sunPosition(jd + t.sunrise).declination,
                              fixHour(12 - sunPosition(jd + t.sunrise).equationOfTime), true);
      var asr = asrTime(opts.asrFactor, lat, sunPosition(jd + t.asr).declination,
                        fixHour(12 - sunPosition(jd + t.asr).equationOfTime));
      var maghrib = sunAngleTime(0.833, lat, sunPosition(jd + t.maghrib).declination,
                              fixHour(12 - sunPosition(jd + t.maghrib).equationOfTime), false);

      var isha;
      if (typeof method.isha === 'object') {
        isha = isNaN(maghrib) ? NaN : maghrib + method.isha.minutes / 60;
      } else {
        isha = sunAngleTime(method.isha, lat, sunPosition(jd + t.isha).declination,
                            fixHour(12 - sunPosition(jd + t.isha).equationOfTime), false);
      }

      times = { fajr: fajr, sunrise: sunrise, dhuhr: midDay, asr: asr, maghrib: maghrib, isha: isha };
    }

    // High-latitude fallback (angle-based) when Fajr/Isha are undefined.
    var night = isNaN(times.sunrise) || isNaN(times.maghrib)
      ? 0 : fixHour(times.sunrise - times.maghrib);
    if (isNaN(times.fajr) && !isNaN(times.sunrise)) {
      times.fajr = times.sunrise - nightPortion(method.fajr, night);
    }
    if (isNaN(times.isha) && !isNaN(times.maghrib) && typeof method.isha !== 'object') {
      times.isha = times.maghrib + nightPortion(method.isha, night);
    }

    // Convert solar (UTC-referenced) hours to local clock hours.
    var out = {};
    for (var key in times) {
      out[key] = isNaN(times[key]) ? null : fixHour(times[key] + tz - lng / 15) * 60;
    }
    return out;
  }

  /* ---------------- Qibla bearing ---------------- */
  var KAABA = { lat: 21.4225, lng: 39.8262 };
  function qiblaBearing(lat, lng) {
    var dLng = KAABA.lng - lng;
    var y = sin(dLng);
    var x = cos(lat) * tan(KAABA.lat) - sin(lat) * cos(dLng);
    return fixAngle(atan2(y, x));
  }

  /* ---------------- Timezone offset via Intl ----------------
   * Hours east of UTC in effect in `timeZone` on the given local date.     */
  function tzOffsetHours(year, month, day, timeZone) {
    try {
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone, hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      var parts = {};
      dtf.formatToParts(new Date(Date.UTC(year, month - 1, day, 12, 0, 0)))
        .forEach(function (p) { parts[p.type] = p.value; });
      var asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day,
                           +parts.hour % 24, +parts.minute, +parts.second);
      var utcNoon = Date.UTC(year, month - 1, day, 12, 0, 0);
      return (asUTC - utcNoon) / 3600000;
    } catch (e) {
      return -new Date().getTimezoneOffset() / 60;
    }
  }

  global.PrayerCalc = {
    METHODS: METHODS,
    compute: compute,
    qiblaBearing: qiblaBearing,
    tzOffsetHours: tzOffsetHours,
    KAABA: KAABA
  };
})(window);
