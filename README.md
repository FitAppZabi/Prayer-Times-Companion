# Prayer Times Companion

A complete, offline-first prayer app for Muslims worldwide — prayer times, Qibla compass, tasbih counter, a duas library and a Hijri calendar in one polished, mobile-first web app. Built by **Zabi Ullah Apps**.

**No account. No tracking. No analytics.** Everything — including the prayer-time astronomy — runs locally on the device. After the first load, the app works fully offline.

## Features

### Home — Prayer times
- Fajr, Sunrise, Dhuhr, Asr, Maghrib and Isha calculated **on-device** with a clean-room PrayTimes-style astronomical engine (`js/praytimes.js`) — no API, no CDN.
- Next prayer highlighted with a **live per-second countdown**; Gregorian + Hijri date; a rotating daily reminder line (14 original reminders).
- **7 calculation methods**: Muslim World League, ISNA (North America), Egyptian General Authority, Umm Al-Qura (Makkah), University of Islamic Sciences Karachi, Diyanet (Turkey), Moonsighting Committee. Asr: Shafi'i/Maliki/Hanbali or Hanafi. The active method is shown on the Home screen.
- **Location**: optional GPS ("Use my location"), or manual selection from **40 built-in world cities** with a **city search** box. Times are computed in each city's own timezone (IANA, DST-aware). The saved city persists between visits. Default: Dubai.
- **Manual per-prayer adjustments** (± minutes, in Settings) to match a local mosque timetable.

### Qibla
- Exact Qibla bearing (degrees from North) for the current location, with a compass dial and Kaaba marker.
- **Live compass** on phones via `deviceorientation` (with iOS permission handling); graceful **static bearing fallback** on desktop / sensor-less devices.
- **Figure-8 calibration instructions** included on the Qibla screen.

### Tasbih
- Big tap counter with 4 dhikr presets (SubhanAllah, Alhamdulillah, Allahu Akbar, La ilaha illallah), targets 33 / 99 / 100 / custom, progress ring bar, rounds, today and all-time totals.
- **Undo button**, reset, optional **vibration on target** (toggle), daily counts persisted in `localStorage`.

### Duas library
- **22 authentic duas**, fully offline, in 6 categories: Morning & Evening, Sleeping & Waking, Travel, Eating, For Parents, Forgiveness.
- Every dua shows the **Arabic text** (always Arabic, elegant Arabic font stack), transliteration, and translations in **English, Urdu and Hindi**, plus its **source reference** (e.g. Quran 2:201, Sahih Muslim 2723, Sahih al-Bukhari 6306). Only widely-known duas from the Quran and well-known collections (Hisn al-Muslim / major hadith books) are included — no invented texts or references.
- **Search** (matches Arabic, transliteration, any translation, or source) and **bookmark favourites**, persisted on-device.

### Hijri calendar
- Current Hijri + Gregorian dates; **important Islamic dates** (Islamic New Year, Ashura, Mawlid, Ramadan start, Eid al-Fitr, Day of Arafah, Eid al-Adha) with calculated Gregorian equivalents, clearly labelled **approximate / moon-sighting dependent**.
- **Monthly prayer timetable** for the selected city with month navigation.
- Manual **Hijri date adjustment** (± days) in Settings.

### Languages & themes
- Full UI in **English, اردو (Urdu), हिन्दी (Hindi) and العربية (Arabic)** — one translation object per language in `js/i18n.js`, so adding a language means adding one object. **RTL layout** for Urdu and Arabic. Dua Arabic text always stays Arabic.
- **Dark and light themes** (green / white / gold), toggle in Settings, persisted.

### Notifications (web build)
- Per-prayer notification toggles + an **adhan-style alert** option, using the Notification API. Permission is requested **only** when a toggle is switched on. Today's remaining prayers are scheduled with timers and rescheduled whenever settings or location change. Settings include a troubleshooting note about battery savers.

### Privacy
Stated in-app (Settings → Privacy): no account, no sign-up, no tracking, no analytics. Location is optional and never leaves the device. Settings, tasbih counts and bookmarks live only in the browser's local storage.

## Run locally

```bash
cd prayer-times-companion
python3 -m http.server 8000
# open http://localhost:8000
```

Any static file server works. (Opening `index.html` via `file://` mostly works too, but a local server is recommended so the service worker and manifest behave.)

## Deploy to GitHub Pages

1. Create a repository (e.g. `prayer-times-companion`) and push this folder's contents to the repo root.
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait for the Pages build; the app is live at `https://<username>.github.io/prayer-times-companion/`.
4. All paths are relative, so it works from a sub-path. The service worker (`sw.js`) caches the app shell (`ptc-v2`) for offline use — bump the cache name when releasing changes.

## Verification (Dubai, 1 Dec 2026, MWL, Shafi'i)

Engine output cross-checked against an independent NOAA-style solar calculation — agreement within **1 minute** on every prayer:

| Prayer | This app | Independent check |
|---|---|---|
| Fajr | 5:26 AM | 5:27 AM |
| Sunrise | 6:47 AM | 6:48 AM |
| Dhuhr | 12:08 PM | 12:08 PM |
| Asr | 3:08 PM | 3:09 PM |
| Maghrib | 5:28 PM | 5:29 PM |
| Isha | 6:45 PM | 6:45 PM |

Qibla bearings verified: Dubai 258.2°, New York 58.5°, London 119.0°. Hijri event conversion verified against the device Islamic calendar for 1447–1449 AH (all dates round-trip exactly).

**Honest note:** official UAE published times for the same day (Dhuhr ~12:20, Asr ~15:30) differ from both this engine and the independent check by ~10–20 minutes. The official UAE calendar applies its own conventions/margins on top of the raw astronomy; the in-app ± minute adjustments exist exactly so users can match their local official/mosque timetable.

## Honest limitations (web build)

- **Notifications**: browsers can throttle or kill background timers (especially with battery savers), and a closed browser tab cannot fire alerts. Reliable background adhan alerts are finalized in the **Android wrapper** (native alarms). The web build is best-effort while the app is open/installed as a PWA.
- **Compass**: needs a phone magnetometer; on desktop it shows the exact static bearing instead. iOS requires the on-screen permission button.
- **Hijri dates**: computed from the civil/Intl Islamic calendar; a local moon sighting can shift an observance by a day — hence the ± days adjustment and the "approximate" label.
- **High latitudes**: when the sun never reaches the Fajr/Isha angle, an angle-based night-portion fallback is used; sunrise/sunset themselves can be undefined near the poles on extreme dates.
- Tasbih custom target uses the browser's `prompt()` dialog.

## Structure

```
index.html          App shell: 5 views (Home / Qibla / Tasbih / Duas / Calendar) + Settings sheet
css/styles.css      Emerald & gold design, dark + light themes, RTL-aware
js/praytimes.js     Prayer-time + Qibla engine (pure JS, no dependencies)
js/i18n.js          UI translations: en / ur / hi / ar (add one object per new language)
js/duas.js          Duas library data (Arabic + transliteration + EN/UR/HI + sources)
js/app.js           App logic: state, rendering, notifications, compass, calendar
manifest.json       PWA manifest
sw.js               Offline cache for the app shell
icons/              App icons (192 / 512 / maskable / favicon)
screenshots/        Phone-viewport screenshots of every tab
```

© Zabi Ullah Apps. Prayer-time astronomy is the standard published method; duas are quoted from the Quran and classical hadith collections with their sources.
