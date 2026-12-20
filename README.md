# RoadCrown AI v11 — Safer Roads, Faster Rescue

Created by Kathiravan A P

Road Safety Hackathon 2027 project covering all three themes: safer speeds, two-wheeler rider/pedestrian safety, and emergency care.

## Features
- Dashboard with Safety Score, high-risk zones, nearest trauma care
- Speed Guard: zone-wise limits (school 25, city 40, SH 60, NH 80 km/h), live warning, voice alert
- Rider Safety: helmet check, weather advice, distraction guard, pillion checklist
- Emergency SOS: golden-hour timer, first-aid steps, 108/112 contacts
- Safe Route Map: animated demo map avoiding risk zones, near trauma care
- Report Hazard: pothole/signal/oil spill reports with Safe Points
- Rewards: points, badges, leaderboard, safety report download
- Life AI: local chatbot (no internet/API key needed)
- App Guidance + Judge Demo guided flow
- Trip Care: family trip share, fatigue break planner, insurance/licence expiry checker, 60-second pre-ride checklist
- Help Nearby: trauma care, emergency numbers, puncture/mechanic, fuel/rest stop, pedestrian safety
- Braking Distance Lab: reaction + braking distance for dry/wet/worn-tyre roads
- Intro animation, enhanced 3D background (perspective road, rotating wireframe globe, orbit rings, floating shards, card tilt), left-side options, mobile bottom navigation

## Run
Double-click `ROADCROWN-START-HERE.bat`, open http://localhost:3500
Or: `npm start` (Node.js only, no npm install needed — zero dependencies)

## Honest notes
- Demo/offline edition: speed, map, hospitals and SOS are labelled sample/demo data.
- Real deployment needs GPS speed, live hospital/ambulance APIs, and authority integration (108/112) with official permissions.
- In a real emergency always call 108 / 112.

## Tools used (ANBU catalog subset + user tools)
Cinematic royal 3D canvas, Motion/GSAP-style animation patterns, tsParticles-style particles, Lucide-style icons, Chart/bar patterns, motionsites.ai motion reference, Playwright-style audit, Node test runner. Relevant subset only — catalog websites/services are references, not installed.

## v5 Drive Mode
Daily GPS-style demo map, bike/car choose, helmet/seat-belt reminders, market 20 / city 40 / town 50 / highway 80 (car 100 where allowed) limits with voice warnings, curve alert, accident SOS family-message + ambulance 108 call flow (demo, no real call/message), 3D ambulance intro, warm cream/plum/coral life-saving palette.

Friendly ambulance, hospital plus symbol and helmet reminder in intro.


## v5 Problem Statement coverage
- Safer Speeds: zone limits, overspeed voice, curve alert, braking lab.
- Two-Wheeler Safety: helmet/pillion, distraction, checklist, fatigue.
- Emergency Care: golden-hour SOS, family flow, 108/112, first aid, trauma route.
Demo/offline edition; sample data labelled. Real emergency call 108/112.


## v6
Different safety toggles (helmet visor, steering wheel, voice horn, curve sign, family heart, night lamp), touch/click burst + drag trail animation, real OpenStreetMap India/world map with zoom + My Location (internet needed for live tiles, offline fallback honest). Demo GPS/SOS labelled, real emergency 108/112.

Intro: positive human UX — smiling helmet rider, family, home, sun, heart (no ambulance in intro; ambulance only in Emergency SOS flow).

Nearby Hospitals: scroll list, nearest first, area-based sample examples (Coimbatore/Chennai/Madurai/Tirupur); real search via OpenStreetMap map, emergency 108.


## v7
Left-side box menu (no dotted line), adult professional dark plum background animation (subtle grid drift, mature palette), problem-statement themes exact, real map/toggles/nearby hospitals preserved. Demo/sample data labelled; real emergency 108/112.


## v8 Live Protection
Front Accident SOS button + highlighted toggle switches: Live GPS (browser geolocation, permission), Blackspot Alert (sample zones), Family Live share message, Crash Detection (motion sensor where allowed + simulate/cancel countdown), Offline Mode (service worker cache + offline first aid). Demo/sample labelled; real emergency 108/112.

## v9 Life AI
- Renamed chatbot: **Life AI** — hi/vanakkam greeting, travel health (vomit/motion sickness, thalavali, mayakkam, fever, dehydration), car/bike doubts (puncture, engine heat, brake fail, battery, fuel), police, rain/night, child/pregnant/elder travel, seat belt/helmet, accident first aid.
- Honest: local knowledge base in browser, no external AI/API call, no internet needed. Serious medical/emergency: doctor / 108-112.
- Quick chips + voice read-out of last answer.


## v11 — Full English + Live GPS Speedometer
- Full English user interface and English voice (`en-IN`) across Drive Mode, Speed Guard, Safety Toggles and Life AI.
- Drive Mode live GPS map: real OpenStreetMap, pulsing **You Are Here** marker, GPS accuracy circle, route trail and follow-location option. Location is used only after browser permission.
- Current speed is shown on a big round speedometer with needle and ticks. Speed comes from device GPS speed when available; otherwise it is calculated from GPS distance and time. Demo slider is clearly labelled when GPS is off.
- Road instructions and limits: narrow road 10, market 20, school/hospital 25, city 40, town 50, highway 80 km/h (car up to 100 where allowed). A round road-limit sign and instruction banner show the maximum speed.
- English overspeed voice repeats at most every 8 seconds: “Go slow. Do not go above the limit. Reduce speed now.”
- Trip stats: GPS distance, maximum speed, GPS accuracy and overspeed alert count.
- Honest notes: live map tiles need internet; GPS accuracy and speed depend on the device/browser and location permission; road type is selected by the user in this edition, so always follow official road signs. Demo SOS/hospitals/blackspots remain labelled. Real emergency: call 108 / 112.
