/*
 * app.js — Prayer Times Companion application logic.
 * Times are computed locally (js/praytimes.js). No network calls.
 * Features: i18n (EN/UR/HI/AR + RTL), light/dark themes, per-prayer
 * minute adjustments, Hijri adjustment, city search, prayer
 * notifications (Notification API + timers), duas library with
 * bookmarks, Hijri calendar with important dates, Qibla compass,
 * tasbih counter with undo.
 */
(function () {
  'use strict';

  /* Adapter over the engine API (window.PrayerCalc in js/praytimes.js). */
  var PC = (function () {
    var C = window.PrayerCalc;
    return {
      METHODS: C.METHODS,
      METHOD_ORDER: ['MWL', 'ISNA', 'EGYPT', 'MAKKAH', 'KARACHI', 'DIYANET', 'MOON'],
      qiblaBearing: C.qiblaBearing,
      getTimes: function (y, m, d, lat, lng, tz, method, asr) {
        return C.compute({
          year: y, month: m, day: d, lat: lat, lng: lng,
          tzOffset: C.tzOffsetHours(y, m, d, tz), method: method, asrFactor: asr
        });
      },
      formatTime: function (mins) {
        if (mins === null || mins === undefined || isNaN(mins)) return '—';
        var total = Math.round(mins), h24 = Math.floor(total / 60) % 24, mm = total % 60;
        var h = h24 % 12; if (h === 0) h = 12;
        return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + (h24 < 12 ? 'AM' : 'PM');
      }
    };
  })();
  var TR = window.I18N.TRANSLATIONS;
  var LS_SETTINGS = 'ptc-settings', LS_TASBIH = 'ptc-tasbih', LS_BOOKMARKS = 'ptc-bookmarks';

  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- Cities (name, country, lat, lng, IANA tz) ---------------- */
  var CITIES = [
    ['Makkah', 'Saudi Arabia', 21.4225, 39.8262, 'Asia/Riyadh'],
    ['Madinah', 'Saudi Arabia', 24.4672, 39.6111, 'Asia/Riyadh'],
    ['Riyadh', 'Saudi Arabia', 24.7136, 46.6753, 'Asia/Riyadh'],
    ['Dubai', 'UAE', 25.2048, 55.2708, 'Asia/Dubai'],
    ['Abu Dhabi', 'UAE', 24.4539, 54.3773, 'Asia/Dubai'],
    ['Sharjah', 'UAE', 25.3463, 55.4209, 'Asia/Dubai'],
    ['Doha', 'Qatar', 25.2854, 51.5310, 'Asia/Qatar'],
    ['Kuwait City', 'Kuwait', 29.3759, 47.9774, 'Asia/Kuwait'],
    ['Muscat', 'Oman', 23.5880, 58.3829, 'Asia/Muscat'],
    ['Manama', 'Bahrain', 26.2285, 50.5860, 'Asia/Bahrain'],
    ['Karachi', 'Pakistan', 24.8608, 67.0011, 'Asia/Karachi'],
    ['Lahore', 'Pakistan', 31.5497, 74.3436, 'Asia/Karachi'],
    ['Islamabad', 'Pakistan', 33.7294, 73.0931, 'Asia/Karachi'],
    ['Delhi', 'India', 28.6139, 77.2090, 'Asia/Kolkata'],
    ['Mumbai', 'India', 19.0760, 72.8777, 'Asia/Kolkata'],
    ['Hyderabad', 'India', 17.3850, 78.4867, 'Asia/Kolkata'],
    ['Dhaka', 'Bangladesh', 23.8103, 90.4125, 'Asia/Dhaka'],
    ['Kabul', 'Afghanistan', 34.5553, 69.2075, 'Asia/Kabul'],
    ['Tehran', 'Iran', 35.6892, 51.3890, 'Asia/Tehran'],
    ['Baghdad', 'Iraq', 33.3152, 44.3661, 'Asia/Baghdad'],
    ['Jerusalem', 'Palestine', 31.7683, 35.2137, 'Asia/Jerusalem'],
    ['Amman', 'Jordan', 31.9454, 35.9284, 'Asia/Amman'],
    ['Cairo', 'Egypt', 30.0444, 31.2357, 'Africa/Cairo'],
    ['Istanbul', 'Türkiye', 41.0082, 28.9784, 'Europe/Istanbul'],
    ['Ankara', 'Türkiye', 39.9334, 32.8597, 'Europe/Istanbul'],
    ['Jakarta', 'Indonesia', -6.2088, 106.8456, 'Asia/Jakarta'],
    ['Kuala Lumpur', 'Malaysia', 3.1390, 101.6869, 'Asia/Kuala_Lumpur'],
    ['Singapore', 'Singapore', 1.3521, 103.8198, 'Asia/Singapore'],
    ['London', 'United Kingdom', 51.5074, -0.1278, 'Europe/London'],
    ['Paris', 'France', 48.8566, 2.3522, 'Europe/Paris'],
    ['Berlin', 'Germany', 52.5200, 13.4050, 'Europe/Berlin'],
    ['Toronto', 'Canada', 43.6532, -79.3832, 'America/Toronto'],
    ['New York', 'USA', 40.7128, -74.0060, 'America/New_York'],
    ['Chicago', 'USA', 41.8781, -87.6298, 'America/Chicago'],
    ['Houston', 'USA', 29.7604, -95.3698, 'America/Chicago'],
    ['Los Angeles', 'USA', 34.0522, -118.2437, 'America/Los_Angeles'],
    ['Sydney', 'Australia', -33.8688, 151.2093, 'Australia/Sydney'],
    ['Melbourne', 'Australia', -37.8136, 144.9631, 'Australia/Sydney'],
    ['Auckland', 'New Zealand', -36.8485, 174.7633, 'Pacific/Auckland'],
    ['Cape Town', 'South Africa', -33.9249, 18.4241, 'Africa/Johannesburg']
  ];

  var PRAYERS = [
    { key: 'fajr', arabic: 'الفجر', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 6V3M4.9 9.9l-1.4-1.4M19.1 9.9l1.4-1.4"/></svg>' },
    { key: 'sunrise', arabic: 'الشروق', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16M6 20a6 6 0 0 1 12 0M12 8V4M5.6 11 4 9.4M18.4 11 20 9.4"/></svg>' },
    { key: 'dhuhr', arabic: 'الظهر', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>' },
    { key: 'asr', arabic: 'العصر', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="3.4"/><path d="M11 4.5V2.8M4.5 11H2.8M6.1 6.1 4.9 4.9M17 21l3.5-3.5M21 14.5A8 8 0 0 1 9.5 21"/></svg>' },
    { key: 'maghrib', arabic: 'المغرب', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 4V7M5 8.5 3.8 7.3M19 8.5l1.2-1.2M3 20h18"/></svg>' },
    { key: 'isha', arabic: 'العشاء', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>' }
  ];
  var PRAYER_KEYS = PRAYERS.map(function (p) { return p.key; });

  var REMINDERS = [
    'Begin with Bismillah — the day opens with His name.',
    'The five prayers are five pauses that give the day its shape.',
    'A short prayer on time is worth more than a long one delayed.',
    'After Fajr, a few quiet minutes of remembrance set the tone for everything.',
    'Gratitude turns an ordinary meal into a blessing.',
    'Call your parents today — a small call, a large reward.',
    'Forgive someone today; it lightens your own heart first.',
    'One page of the Quran a day keeps the heart connected.',
    'Give something small in charity — it never decreases wealth.',
    'Before sleep, end the day the way it began: with His name.',
    'Patience is also worship — especially when it is hardest.',
    'The best dhikr is a heart that remembers, not only a tongue that counts.',
    'Make dua for others; the angels say “Ameen, and for you the same.”',
    'Friday is a gift in the middle of the week — dress well, arrive early, listen.'
  ];

  var DHIKR = [
    { ar: 'سُبْحَانَ الله', tr: 'SubhanAllah' },
    { ar: 'الْحَمْدُ لِلَّه', tr: 'Alhamdulillah' },
    { ar: 'اللهُ أَكْبَر', tr: 'Allahu Akbar' },
    { ar: 'لَا إِلَهَ إِلَّا الله', tr: 'La ilaha illallah' }
  ];

  /* ---------------- Settings & state ---------------- */
  function zeroAdjust() { return { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }; }
  function zeroNotif() { return { fajr: false, sunrise: false, dhuhr: false, asr: false, maghrib: false, isha: false }; }

  var settings = {
    method: 'MWL', asr: 1, cityIndex: 3, custom: null,
    lang: 'en', theme: 'dark', hijriAdj: 0,
    adjust: zeroAdjust(), notif: zeroNotif(), adhan: false
  };
  try {
    var saved = JSON.parse(localStorage.getItem(LS_SETTINGS) || 'null');
    if (saved) {
      for (var k in settings) if (saved[k] !== undefined) settings[k] = saved[k];
      settings.adjust = Object.assign(zeroAdjust(), saved.adjust || {});
      settings.notif = Object.assign(zeroNotif(), saved.notif || {});
    }
  } catch (e) { /* fresh start */ }

  function saveSettings() { try { localStorage.setItem(LS_SETTINGS, JSON.stringify(settings)); } catch (e) {} }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  var tasbih = { date: todayKey(), count: 0, rounds: 0, todayTotal: 0, total: 0, target: 33, dhikr: 0, vibrate: true };
  try {
    var ts = JSON.parse(localStorage.getItem(LS_TASBIH) || 'null');
    if (ts) tasbih = ts;
    if (tasbih.date !== todayKey()) {
      tasbih = { date: todayKey(), count: 0, rounds: 0, todayTotal: 0,
                 total: tasbih.total || 0, target: tasbih.target || 33,
                 dhikr: tasbih.dhikr || 0, vibrate: tasbih.vibrate !== false };
    }
  } catch (e) { /* ignore */ }
  function saveTasbih() { try { localStorage.setItem(LS_TASBIH, JSON.stringify(tasbih)); } catch (e) {} }

  var bookmarks = [];
  try { bookmarks = JSON.parse(localStorage.getItem(LS_BOOKMARKS) || '[]'); } catch (e) { bookmarks = []; }
  function saveBookmarks() { try { localStorage.setItem(LS_BOOKMARKS, JSON.stringify(bookmarks)); } catch (e) {} }

  var duaCat = 'all', duaQuery = '';
  var monthOffset = 0;
  var notifTimers = [];
  var currentView = 'times';

  /* ---------------- i18n helpers ---------------- */
  function t(key) {
    var d = TR[settings.lang] || TR.en;
    return d[key] !== undefined ? d[key] : TR.en[key];
  }
  function prayerName(key) { return (t('prayers') || TR.en.prayers)[key]; }
  function locale() { return (TR[settings.lang] || TR.en).locale; }

  function applyI18n() {
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = (TR[settings.lang] || TR.en).dir;
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var v = t(els[i].getAttribute('data-i18n'));
      if (typeof v === 'string') els[i].textContent = v;
    }
    $('citySearch').placeholder = t('searchCity');
    $('duaSearch').placeholder = t('searchDuas');
  }

  function applyTheme() { document.documentElement.setAttribute('data-theme', settings.theme); }

  /* ---------------- Location helpers ---------------- */
  function currentLoc() {
    if (settings.custom) return settings.custom;
    var c = CITIES[settings.cityIndex] || CITIES[3];
    return { name: c[0] + ', ' + c[1], lat: c[2], lng: c[3], tz: c[4], manual: true };
  }

  function partsIn(tz, date) {
    var dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false
    });
    var o = {};
    dtf.formatToParts(date).forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
    if (o.hour === 24) o.hour = 0;
    return o;
  }

  function adjusted(raw) {
    var out = {};
    PRAYER_KEYS.forEach(function (key) {
      out[key] = (raw[key] === null || raw[key] === undefined) ? null : raw[key] + (settings.adjust[key] || 0);
    });
    return out;
  }
  function computeFor(y, m, d, loc) {
    var raw = PC.getTimes(y, m, d, loc.lat, loc.lng, loc.tz, settings.method, settings.asr);
    return adjusted(raw);
  }
  function todaysTimes(loc) {
    var p = partsIn(loc.tz, new Date());
    return { times: computeFor(p.year, p.month, p.day, loc), parts: p };
  }

  function fmt(mins, loc) {
    if (mins === null || mins === undefined || isNaN(mins)) return '—';
    /* `mins` are already local clock minutes for the location (the engine
       applied the timezone), so format them as UTC to avoid shifting twice.
       Only the locale's 12h/AM-PM style is borrowed. */
    var dt = new Date(Date.UTC(2000, 0, 1, 0, 0) + Math.round(mins) * 60000);
    try {
      return new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' }).format(dt);
    } catch (e) { return PC.formatTime(mins); }
  }
  function fmtPlain(mins) { return PC.formatTime(mins); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------------- Hijri ---------------- */
  function hijriPartsRaw(y, m, d) {
    var date = new Date(Date.UTC(y, m - 1, d));
    try {
      var parts = {};
      new Intl.DateTimeFormat('en-u-ca-islamic', { year: 'numeric', month: 'numeric', day: 'numeric' })
        .formatToParts(date).forEach(function (p) { parts[p.type] = parseInt(p.value, 10); });
      if (parts.year) return parts;
    } catch (e) { /* fall through */ }
    return arithmeticHijri(y, m, d);
  }
  function hijriParts(y, m, d) {
    var shifted = new Date(Date.UTC(y, m - 1, d) + settings.hijriAdj * 86400000);
    return hijriPartsRaw(shifted.getUTCFullYear(), shifted.getUTCMonth() + 1, shifted.getUTCDate());
  }
  function hijriLong(y, m, d) {
    var shifted = new Date(Date.UTC(y, m - 1, d) + settings.hijriAdj * 86400000);
    try {
      return new Intl.DateTimeFormat(locale() + '-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(shifted);
    } catch (e) {
      var h = hijriParts(y, m, d);
      return h.day + ' / ' + h.month + ' / ' + h.year + ' AH';
    }
  }
  function arithmeticHijri(gy, gm, gd) {
    var jd = Math.floor(Date.UTC(gy, gm - 1, gd) / 86400000) + 2440588;
    var l = jd - 1948440 + 10632, n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    return { month: Math.floor((24 * l) / 709), day: l - Math.floor((709 * Math.floor((24 * l) / 709)) / 24), year: 30 * n + j - 30 };
  }
  /* Tabular (civil) Hijri -> Gregorian, then nudged to match the Intl calendar. */
  function hijriToGregorian(hy, hm, hd) {
    var jd = hd + Math.ceil(29.5 * (hm - 1)) + (hy - 1) * 354 + Math.floor((3 + 11 * hy) / 30) + 1948439.5;
    var base = new Date(Math.round(jd - 2440587.5) * 86400000);
    var candidates = [0, -1, 1, -2, 2, -3, 3];
    for (var i = 0; i < candidates.length; i++) {
      var cand = new Date(base.getTime() + candidates[i] * 86400000);
      var hp = hijriPartsRaw(cand.getUTCFullYear(), cand.getUTCMonth() + 1, cand.getUTCDate());
      if (hp.month === hm && hp.day === hd) return cand;
    }
    return base;
  }

  var ISLAMIC_EVENTS = [
    { key: 'newYear', m: 1, d: 1 }, { key: 'ashura', m: 1, d: 10 },
    { key: 'mawlid', m: 3, d: 12 }, { key: 'ramadan', m: 9, d: 1 },
    { key: 'fitr', m: 10, d: 1 }, { key: 'arafah', m: 12, d: 9 }, { key: 'adha', m: 12, d: 10 }
  ];

  /* ---------------- Render: times ---------------- */
  var state = { nextKey: null, nextMins: null, nextIsTomorrow: false, loc: null, parts: null, dayStamp: '' };

  function renderTimes() {
    var loc = currentLoc();
    var res = todaysTimes(loc);
    var times = res.times, p = res.parts;
    state.loc = loc; state.parts = p;
    state.dayStamp = p.year + '-' + p.month + '-' + p.day;

    var dateObj = new Date(Date.UTC(p.year, p.month - 1, p.day, 12));
    $('gregorianDate').textContent = new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(dateObj);
    $('hijriDate').textContent = hijriLong(p.year, p.month, p.day);
    $('locationName').textContent = loc.name;

    var nowMin = p.hour * 60 + p.minute + p.second / 60;
    var nextKey = null;
    for (var i = 0; i < PRAYER_KEYS.length; i++) {
      if (times[PRAYER_KEYS[i]] !== null && times[PRAYER_KEYS[i]] > nowMin) { nextKey = PRAYER_KEYS[i]; break; }
    }
    var isTomorrow = false, nextMins;
    if (!nextKey) {
      nextKey = 'fajr'; isTomorrow = true;
      var tmr = new Date(Date.UTC(p.year, p.month - 1, p.day) + 86400000);
      nextMins = computeFor(tmr.getUTCFullYear(), tmr.getUTCMonth() + 1, tmr.getUTCDate(), loc).fajr;
    } else nextMins = times[nextKey];
    state.nextKey = nextKey; state.nextMins = nextMins; state.nextIsTomorrow = isTomorrow;

    $('nextName').textContent = prayerName(nextKey);
    $('nextTime').textContent = fmt(nextMins, loc) + (isTomorrow ? ' · ' + t('tomorrow') : '');
    $('nextSub').textContent = t('until') + ' ' + prayerName(nextKey);
    $('methodChip').textContent = t('methodChip') + ': ' + PC.METHODS[settings.method].label +
      ' · ' + (settings.asr === 2 ? t('asrHanafi') : t('asrShafii'));
    $('tzNote').textContent = t('timesFor') + ' ' + loc.name + ' (' + loc.tz.replace(/_/g, ' ') + ')';

    var dayIdx = Math.floor(Date.now() / 86400000);
    $('dailyReminder').textContent = REMINDERS[dayIdx % REMINDERS.length];

    var list = $('prayerList'); list.innerHTML = '';
    PRAYERS.forEach(function (pr) {
      var li = document.createElement('li');
      if (pr.key === nextKey && !isTomorrow) li.className = 'next';
      else if (!isTomorrow && times[pr.key] !== null && times[pr.key] <= nowMin) li.className = 'passed';
      li.innerHTML = '<span class="p-icon">' + pr.icon + '</span>' +
        '<span class="p-name">' + prayerName(pr.key) + '<small lang="ar" dir="rtl">' + pr.arabic + '</small></span>' +
        '<span class="p-time">' + fmt(times[pr.key], loc) + '</span>';
      list.appendChild(li);
    });

    renderQibla(loc);
    renderCalendar(loc, p);
    if (currentView === 'calendar') renderMonth();
    scheduleNotifications();
  }

  function tickCountdown() {
    if (!state.loc) return;
    var p = partsIn(state.loc.tz, new Date());
    if (state.dayStamp && (p.year + '-' + p.month + '-' + p.day) !== state.dayStamp) { renderTimes(); return; }
    var nowMin = p.hour * 60 + p.minute + p.second / 60;
    var target = state.nextMins + (state.nextIsTomorrow ? 1440 : 0);
    var remainSec = Math.max(0, Math.round((target - nowMin) * 60));
    $('countdown').textContent = pad(Math.floor(remainSec / 3600)) + ':' + pad(Math.floor(remainSec % 3600 / 60)) + ':' + pad(remainSec % 60);
    if (remainSec === 0) renderTimes();
  }

  /* ---------------- Qibla ---------------- */
  var qiblaBearing = null, compassOn = false;

  function renderQibla(loc) {
    qiblaBearing = PC.qiblaBearing(loc.lat, loc.lng);
    $('bearingText').textContent = qiblaBearing.toFixed(1) + '°';
    $('qiblaLoc').textContent = t('qiblaFrom') + ' ' + loc.name;
    positionKaaba(0);
    updateCompassNote();
  }
  function positionKaaba(heading) {
    if (qiblaBearing === null) return;
    var face = $('compass').querySelector('.compass-face');
    face.style.transform = 'rotate(' + (-heading) + 'deg)';
    var rel = ((qiblaBearing - heading) % 360 + 360) % 360;
    var rad = (rel - 90) * Math.PI / 180;
    var marker = $('kaabaMarker');
    marker.style.left = (50 + Math.cos(rad) * 36) + '%';
    marker.style.top = (50 + Math.sin(rad) * 36) + '%';
  }
  function updateCompassNote(heading) {
    var note = $('compassNote');
    if (compassOn && typeof heading === 'number') {
      var rel = ((qiblaBearing - heading) % 360 + 360) % 360;
      note.textContent = (rel < 6 || rel > 354)
        ? t('compassAligned')
        : t('compassTurn') + ' ' + t('compassFacing') + ' ' + Math.round(heading) + '°.';
    } else if (compassOn) {
      note.textContent = t('compassLive');
    } else {
      note.textContent = ('DeviceOrientationEvent' in window) ? t('compassHold') : t('compassFallback');
    }
  }
  function onOrientation(e) {
    var heading = null;
    if (typeof e.webkitCompassHeading === 'number') heading = e.webkitCompassHeading;
    else if (e.alpha !== null) heading = (360 - e.alpha) % 360;
    if (heading === null || isNaN(heading)) return;
    positionKaaba(heading);
    updateCompassNote(heading);
  }
  function enableCompass() {
    function start() {
      window.addEventListener('deviceorientation', onOrientation, true);
      compassOn = true; $('compassBtn').classList.add('hidden'); updateCompassNote();
    }
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function (res) {
        if (res === 'granted') start();
        else $('compassNote').textContent = t('compassDenied');
      }).catch(function () { $('compassNote').textContent = t('compassNoSensor'); });
    } else if ('DeviceOrientationEvent' in window) start();
    else $('compassNote').textContent = t('compassNoSensor');
  }

  /* ---------------- Calendar view ---------------- */
  function renderCalendar(loc, p) {
    $('calHijri').textContent = hijriLong(p.year, p.month, p.day);
    var dateObj = new Date(Date.UTC(p.year, p.month - 1, p.day, 12));
    $('calGreg').textContent = new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(dateObj);
    $('calLoc').textContent = loc.name;

    var hp = hijriParts(p.year, p.month, p.day);
    var todayUTC = Date.UTC(p.year, p.month - 1, p.day);
    var names = t('events') || TR.en.events;
    var items = ISLAMIC_EVENTS.map(function (ev) {
      var g = hijriToGregorian(hp.year, ev.m, ev.d);
      if (g.getTime() < todayUTC - 86400000) g = hijriToGregorian(hp.year + 1, ev.m, ev.d);
      return { ev: ev, date: g };
    }).sort(function (a, b) { return a.date - b.date; });

    var ul = $('eventList'); ul.innerHTML = '';
    var markedNext = false;
    items.forEach(function (item) {
      var li = document.createElement('li');
      var past = item.date.getTime() < todayUTC;
      if (past) li.className = 'past';
      else if (!markedNext) { li.className = 'next-event'; markedNext = true; }
      var hijriLabel, gregLabel;
      try {
        hijriLabel = new Intl.DateTimeFormat(locale() + '-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(item.date);
        gregLabel = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(item.date);
      } catch (e) { hijriLabel = item.ev.d + '/' + item.ev.m; gregLabel = item.date.toDateString(); }
      li.innerHTML = '<span class="event-name">' + names[item.ev.key] + '<small>' + hijriLabel + '</small></span>' +
        '<span class="event-date">' + gregLabel + '</span>';
      ul.appendChild(li);
    });
  }

  /* ---------------- Month table ---------------- */
  function renderMonth() {
    var loc = currentLoc();
    var p = partsIn(loc.tz, new Date());
    var base = new Date(Date.UTC(p.year, p.month - 1 + monthOffset, 1));
    var y = base.getUTCFullYear(), m = base.getUTCMonth() + 1;
    var days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    $('monthTitle').textContent = new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(y, m - 1, 12)));
    $('monthSub').textContent = loc.name + ' · ' + PC.METHODS[settings.method].label;

    var head = $('monthHeadRow'); head.innerHTML = '';
    var th0 = document.createElement('th'); th0.textContent = '#'; head.appendChild(th0);
    PRAYERS.forEach(function (pr) {
      var th = document.createElement('th'); th.textContent = prayerName(pr.key); head.appendChild(th);
    });
    var body = $('monthBody'); body.innerHTML = '';
    var todayP = partsIn(loc.tz, new Date());
    for (var d = 1; d <= days; d++) {
      var times = computeFor(y, m, d, loc);
      var tr = document.createElement('tr');
      if (monthOffset === 0 && d === todayP.day) tr.className = 'today';
      var cells = [d].concat(PRAYER_KEYS.map(function (key) { return fmtPlain(times[key]); }));
      cells.forEach(function (c) {
        var td = document.createElement('td'); td.textContent = c; tr.appendChild(td);
      });
      body.appendChild(tr);
    }
  }

  /* ---------------- Duas ---------------- */
  function renderDuaCats() {
    var wrap = $('duaCats'); wrap.innerHTML = '';
    var defs = [{ id: 'all', label: t('allCats') }, { id: 'fav', label: '★ ' + t('favorites') }]
      .concat(window.DUAS.CATEGORIES.map(function (c) { return { id: c, label: t('cat_' + c) }; }));
    defs.forEach(function (def) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = def.label;
      if (duaCat === def.id) b.className = 'active';
      b.addEventListener('click', function () { duaCat = def.id; renderDuaCats(); renderDuas(); });
      wrap.appendChild(b);
    });
  }
  function renderDuas() {
    var list = $('duaList'); list.innerHTML = '';
    var lang = settings.lang;
    var q = duaQuery.trim().toLowerCase();
    var catNames = {};
    window.DUAS.CATEGORIES.forEach(function (c) { catNames[c] = t('cat_' + c); });
    var shown = 0;
    window.DUAS.LIST.forEach(function (dua) {
      if (duaCat === 'fav' && bookmarks.indexOf(dua.id) === -1) return;
      if (duaCat !== 'all' && duaCat !== 'fav' && dua.cat !== duaCat) return;
      if (q) {
        var hay = (dua.ar + ' ' + dua.tr + ' ' + dua.en + ' ' + dua.ur + ' ' + dua.hi + ' ' + dua.ref + ' ' + catNames[dua.cat]).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      }
      shown++;
      var saved = bookmarks.indexOf(dua.id) !== -1;
      var item = document.createElement('article');
      item.className = 'dua-item';
      var meaning = dua[lang] || dua.en;
      item.innerHTML =
        '<div class="dua-head"><span class="dua-cat">' + catNames[dua.cat] + '</span>' +
        '<button class="dua-bookmark' + (saved ? ' saved' : '') + '" aria-label="bookmark">' +
        '<svg viewBox="0 0 24 24" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8"><path d="M6 3.5h12V21l-6-4.2L6 21z"/></svg></button></div>' +
        '<p class="dua-ar" lang="ar" dir="rtl">' + dua.ar + '</p>' +
        '<p class="dua-tr">' + dua.tr + '</p>' +
        '<p class="dua-mean"></p>' +
        '<div class="dua-meta"><span>' + t('source') + ': ' + dua.ref + '</span>' +
        (dua.repeat ? '<span class="dua-repeat">' + t('repeat') + ' ' + dua.repeat + '×</span>' : '') + '</div>';
      item.querySelector('.dua-mean').textContent = meaning;
      item.querySelector('.dua-bookmark').addEventListener('click', function () {
        var i = bookmarks.indexOf(dua.id);
        if (i === -1) bookmarks.push(dua.id); else bookmarks.splice(i, 1);
        saveBookmarks(); renderDuas();
      });
      list.appendChild(item);
    });
    if (!shown) {
      var empty = document.createElement('p');
      empty.className = 'dua-empty'; empty.textContent = t('noDuas');
      list.appendChild(empty);
    }
  }

  /* ---------------- Tasbih ---------------- */
  function renderTasbih() {
    $('tasbihCount').textContent = tasbih.count;
    $('tasbihTarget').textContent = '/ ' + tasbih.target;
    $('tasbihRounds').textContent = tasbih.rounds;
    $('tasbihToday').textContent = tasbih.todayTotal;
    $('tasbihTotal').textContent = tasbih.total;
    $('tasbihProgress').style.width = Math.min(100, tasbih.count / tasbih.target * 100) + '%';
    $('vibrateToggle').checked = tasbih.vibrate !== false;
    var row = $('dhikrRow'); row.innerHTML = '';
    DHIKR.forEach(function (d, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = d.tr + ' · <span lang="ar">' + d.ar + '</span>';
      if (i === tasbih.dhikr) b.className = 'active';
      b.addEventListener('click', function () { tasbih.dhikr = i; saveTasbih(); renderTasbih(); });
      row.appendChild(b);
    });
    $('targetRow').querySelectorAll('button').forEach(function (b) {
      var v = b.getAttribute('data-target');
      b.classList.toggle('active', v !== 'custom' && parseInt(v, 10) === tasbih.target);
    });
  }
  function tasbihTap() {
    tasbih.count++; tasbih.todayTotal++; tasbih.total++;
    if (tasbih.count >= tasbih.target) {
      tasbih.rounds++; tasbih.count = 0;
      if (tasbih.vibrate !== false && navigator.vibrate) navigator.vibrate([60, 40, 60]);
    } else if (tasbih.vibrate !== false && navigator.vibrate) navigator.vibrate(8);
    saveTasbih(); renderTasbih();
  }
  function tasbihUndo() {
    if (tasbih.count > 0) tasbih.count--;
    else if (tasbih.rounds > 0) { tasbih.rounds--; tasbih.count = tasbih.target - 1; }
    else return;
    tasbih.todayTotal = Math.max(0, tasbih.todayTotal - 1);
    tasbih.total = Math.max(0, tasbih.total - 1);
    saveTasbih(); renderTasbih();
  }

  /* ---------------- Notifications ---------------- */
  function notifBodyFor(key) {
    var tpl = settings.adhan ? t('notifBodyAdhan') : t('notifBody');
    return tpl.replace('{prayer}', prayerName(key));
  }
  function scheduleNotifications() {
    notifTimers.forEach(clearTimeout); notifTimers = [];
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var loc = currentLoc();
    var res = todaysTimes(loc);
    var p = res.parts;
    var nowMs = (p.hour * 3600 + p.minute * 60 + p.second) * 1000;
    PRAYER_KEYS.forEach(function (key) {
      if (!settings.notif[key] || res.times[key] === null) return;
      var delay = res.times[key] * 60000 - nowMs;
      if (delay <= 0) return;
      var timer = setTimeout(function () {
        try { new Notification(t('notifTitle'), { body: notifBodyFor(key), icon: 'icons/icon-192.png', tag: 'ptc-' + key }); } catch (e) {}
        scheduleNotifications();
      }, Math.min(delay, 2147483647));
      notifTimers.push(timer);
    });
  }
  function buildNotifList() {
    var wrap = $('notifList'); wrap.innerHTML = '';
    PRAYER_KEYS.forEach(function (key) {
      var label = document.createElement('label');
      label.className = 'switch-row';
      var span = document.createElement('span'); span.textContent = prayerName(key);
      var input = document.createElement('input');
      input.type = 'checkbox'; input.checked = !!settings.notif[key];
      input.addEventListener('change', function () {
        if (input.checked) {
          if (!('Notification' in window)) { input.checked = false; $('notifStatus').textContent = t('notifUnsupported'); return; }
          if (Notification.permission === 'granted') {
            settings.notif[key] = true; saveSettings(); scheduleNotifications();
          } else if (Notification.permission === 'denied') {
            input.checked = false; $('notifStatus').textContent = t('notifDenied');
          } else {
            Notification.requestPermission().then(function (perm) {
              if (perm === 'granted') { settings.notif[key] = true; $('notifStatus').textContent = ''; }
              else { input.checked = false; settings.notif[key] = false; $('notifStatus').textContent = t('notifDenied'); }
              saveSettings(); scheduleNotifications();
            });
            return;
          }
        } else settings.notif[key] = false;
        saveSettings(); scheduleNotifications();
      });
      label.appendChild(span); label.appendChild(input);
      wrap.appendChild(label);
    });
    $('adhanToggle').checked = !!settings.adhan;
  }

  /* ---------------- Adjustments UI ---------------- */
  function buildAdjGrid() {
    var grid = $('adjGrid'); grid.innerHTML = '';
    PRAYER_KEYS.forEach(function (key) {
      var item = document.createElement('div');
      item.className = 'adj-item';
      item.innerHTML = '<label>' + prayerName(key) + '</label><div class="adj-ctrl">' +
        '<button type="button" data-d="-1">−</button><output>' +
        (settings.adjust[key] > 0 ? '+' : '') + settings.adjust[key] + '</output>' +
        '<button type="button" data-d="1">+</button></div>';
      item.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          var d = parseInt(b.getAttribute('data-d'), 10);
          settings.adjust[key] = Math.max(-60, Math.min(60, (settings.adjust[key] || 0) + d));
          saveSettings(); buildAdjGrid(); renderTimes();
        });
      });
      grid.appendChild(item);
    });
    $('hijriAdjVal').textContent = (settings.hijriAdj > 0 ? '+' : '') + settings.hijriAdj;
  }

  /* ---------------- Controls ---------------- */
  function fillCitySelect(sel, query) {
    sel.innerHTML = '';
    var q = (query || '').trim().toLowerCase();
    CITIES.forEach(function (c, i) {
      if (q && (c[0] + ' ' + c[1]).toLowerCase().indexOf(q) === -1) return;
      var opt = document.createElement('option');
      opt.value = i; opt.textContent = c[0] + ', ' + c[1];
      sel.appendChild(opt);
    });
    if (!settings.custom) sel.value = settings.cityIndex;
  }
  function fillMethods(sel) {
    sel.innerHTML = '';
    PC.METHOD_ORDER.forEach(function (key) {
      var opt = document.createElement('option');
      opt.value = key; opt.textContent = PC.METHODS[key].label;
      sel.appendChild(opt);
    });
    sel.value = settings.method;
  }
  function fillLangs() {
    var sel = $('langSelect'); sel.innerHTML = '';
    window.I18N.LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l.code; opt.textContent = l.label;
      sel.appendChild(opt);
    });
    sel.value = settings.lang;
  }
  function markSegmented(wrap, attr, val) {
    wrap.querySelectorAll('button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute(attr) === String(val));
    });
  }
  function syncControls() {
    fillCitySelect($('citySelect'), $('citySearch').value);
    fillCitySelect($('citySelect2'), '');
    fillMethods($('methodSelect')); fillMethods($('methodSelect2'));
    fillLangs();
    markSegmented($('asrSegmented'), 'data-asr', settings.asr);
    markSegmented($('asrSegmented2'), 'data-asr', settings.asr);
    markSegmented($('themeSegmented'), 'data-theme-val', settings.theme);
    buildAdjGrid(); buildNotifList();
  }
  function setCityFromSelect(sel) {
    var idx = parseInt(sel.value, 10);
    if (!isNaN(idx)) { settings.cityIndex = idx; settings.custom = null; saveSettings(); renderTimes(); syncControls(); }
  }
  function wireSegmented(wrap, fn) {
    wrap.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { fn(b); });
    });
  }

  /* ---------------- Navigation ---------------- */
  function showView(name) {
    currentView = name;
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('active', v.id === 'view-' + name); });
    document.querySelectorAll('.bottom-nav button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-view') === name);
    });
    if (name === 'calendar') renderMonth();
    if (name === 'qibla') updateCompassNote();
    window.scrollTo(0, 0);
  }

  /* ---------------- Init ---------------- */
  function init() {
    applyTheme(); applyI18n(); syncControls(); renderTimes(); renderTasbih(); renderDuaCats(); renderDuas();
    tickCountdown();
    setInterval(tickCountdown, 1000);
    setInterval(function () { if (state.loc) renderTimes(); }, 30000);

    document.querySelectorAll('.bottom-nav button').forEach(function (b) {
      b.addEventListener('click', function () { showView(b.getAttribute('data-view')); });
    });
    var hash = (location.hash || '').replace('#', '');
    if (['times', 'qibla', 'tasbih', 'duas', 'calendar'].indexOf(hash) !== -1) showView(hash);
    if (hash === 'month') showView('calendar');

    if ('DeviceOrientationEvent' in window) $('compassBtn').classList.remove('hidden');
    $('compassBtn').addEventListener('click', enableCompass);

    $('citySearch').addEventListener('input', function () { fillCitySelect($('citySelect'), this.value); });
    $('citySelect').addEventListener('change', function () { setCityFromSelect(this); });
    $('citySelect2').addEventListener('change', function () { setCityFromSelect(this); });
    $('methodSelect').addEventListener('change', function () { settings.method = this.value; saveSettings(); syncControls(); renderTimes(); });
    $('methodSelect2').addEventListener('change', function () { settings.method = this.value; saveSettings(); syncControls(); renderTimes(); });
    wireSegmented($('asrSegmented'), function (b) { settings.asr = parseInt(b.getAttribute('data-asr'), 10); saveSettings(); syncControls(); renderTimes(); });
    wireSegmented($('asrSegmented2'), function (b) { settings.asr = parseInt(b.getAttribute('data-asr'), 10); saveSettings(); syncControls(); renderTimes(); });
    wireSegmented($('themeSegmented'), function (b) { settings.theme = b.getAttribute('data-theme-val'); saveSettings(); applyTheme(); markSegmented($('themeSegmented'), 'data-theme-val', settings.theme); });
    $('langSelect').addEventListener('change', function () {
      settings.lang = this.value; saveSettings();
      applyI18n(); syncControls(); renderTimes(); renderDuaCats(); renderDuas();
    });

    $('hijriMinus').addEventListener('click', function () { settings.hijriAdj = Math.max(-3, settings.hijriAdj - 1); saveSettings(); buildAdjGrid(); renderTimes(); });
    $('hijriPlus').addEventListener('click', function () { settings.hijriAdj = Math.min(3, settings.hijriAdj + 1); saveSettings(); buildAdjGrid(); renderTimes(); });

    $('adhanToggle').addEventListener('change', function () { settings.adhan = this.checked; saveSettings(); scheduleNotifications(); });

    $('geoBtn').addEventListener('click', function () {
      var status = $('geoStatus');
      if (!navigator.geolocation) { status.textContent = t('geoUnsupported'); return; }
      status.textContent = t('locating');
      navigator.geolocation.getCurrentPosition(function (pos) {
        settings.custom = {
          name: pos.coords.latitude.toFixed(2) + ', ' + pos.coords.longitude.toFixed(2),
          lat: pos.coords.latitude, lng: pos.coords.longitude,
          tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', manual: false
        };
        saveSettings(); status.textContent = t('geoOk'); renderTimes();
      }, function () { status.textContent = t('geoFail'); }, { timeout: 12000, maximumAge: 600000 });
    });

    $('monthPrev').addEventListener('click', function () { monthOffset--; renderMonth(); });
    $('monthNext').addEventListener('click', function () { monthOffset++; renderMonth(); });

    $('duaSearch').addEventListener('input', function () { duaQuery = this.value; renderDuas(); });

    $('tasbihBtn').addEventListener('click', tasbihTap);
    $('tasbihUndo').addEventListener('click', tasbihUndo);
    $('tasbihReset').addEventListener('click', function () {
      tasbih.count = 0; tasbih.rounds = 0; saveTasbih(); renderTasbih();
    });
    $('vibrateToggle').addEventListener('change', function () { tasbih.vibrate = this.checked; saveTasbih(); });
    $('targetRow').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-target');
        if (v === 'custom') {
          var n = parseInt(prompt(t('customPrompt'), String(tasbih.target)), 10);
          if (!isNaN(n) && n > 0) tasbih.target = n;
        } else tasbih.target = parseInt(v, 10);
        if (tasbih.count >= tasbih.target) tasbih.count = 0;
        saveTasbih(); renderTasbih();
      });
    });

    $('settingsBtn').addEventListener('click', function () { $('settingsSheet').classList.remove('hidden'); });
    $('settingsClose').addEventListener('click', function () { $('settingsSheet').classList.add('hidden'); });
    $('settingsSheet').addEventListener('click', function (e) {
      if (e.target === this) this.classList.add('hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
