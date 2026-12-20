import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const html=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const readme=fs.readFileSync(new URL('../README.md',import.meta.url),'utf8');
test('creator only',()=>{assert.match(html,/Created by Kathiravan A P/)});
test('left nav + guidance',()=>{assert.match(html,/App Guidance/);assert.match(html,/box menu/)});
test('no green dominance',()=>{assert.doesNotMatch(html,/#00ff|green/i)});
test('themes covered',()=>{assert.match(html,/Speed Guard/);assert.match(html,/Helmet/);assert.match(html,/Emergency SOS/);assert.match(html,/Golden Hour/i)});
test('intro + 3d',()=>{assert.match(html,/ROADCROWN AI/);assert.match(html,/canvas/)});
test('honest readme',()=>{assert.match(readme,/demo/i);assert.match(readme,/108/)});
test('ai guide local',()=>{assert.match(html,/Life AI/)});
test('rewards + report',()=>{assert.match(html,/Safe Points/);assert.match(html,/Report Hazard/)});

test('human useful v2',()=>{assert.match(html,/Trip Care/);assert.match(html,/Family Trip Share/);assert.match(html,/Fatigue/);assert.match(html,/Help Nearby/);assert.match(html,/Braking Distance Lab/);assert.match(html,/Pre-Ride Checklist/)});
test('enhanced 3d',()=>{assert.match(html,/perspective road/);assert.match(html,/wireframe globe/);assert.match(html,/orbit/)});
test('v3 drive mode gps',()=>{assert.match(html,/Drive Mode/);assert.match(html,/Choose Vehicle/);assert.match(html,/seat belt/i);assert.match(html,/Market road/);assert.match(html,/Curve ahead/);assert.match(html,/Accident SOS/);assert.match(html,/ambScene/)});
test('v3 new palette not blue gold',()=>{assert.doesNotMatch(html,/#10245e|#ffb347/i);assert.match(html,/#17101f/)});

test('v6 positive human intro no ambulance front',()=>{assert.match(html,/humanSvg/);assert.match(html,/Smiling rider/);assert.match(html,/hospitalPlus/);assert.match(html,/Wear Helmet/);assert.doesNotMatch(html,/ambSvg/)});
test('v5 problem statement exact',()=>{assert.match(html,/Problem Statement — Exactly Implemented/);assert.match(html,/Safer Speeds/);assert.match(html,/Two-Wheeler Safety/);assert.match(html,/Emergency Care/)});

test('v6 toggles touch real map',()=>{assert.match(html,/Safety Toggles/);assert.match(html,/Helmet Visor Toggle/);assert.match(html,/touchFx/);assert.match(html,/Real World Map/);assert.match(html,/openstreetmap/i);assert.match(html,/My Location/)});

test('nearby hospitals scroll nearest first',()=>{assert.match(html,/Nearby Hospitals — Nearest First/);assert.match(html,/hospScroll/);assert.match(html,/sample example list/);assert.match(html,/OpenStreetMap/)});

test('v7 box menu no dotted line adult bg',()=>{assert.match(html,/box menu/);assert.doesNotMatch(html,/nav:before/);assert.doesNotMatch(html,/nav button:before/);assert.match(html,/gridDrift/);assert.match(html,/#17101f/)});

test('v8 live protection switches sos front',()=>{assert.match(html,/ACCIDENT SOS/);assert.match(html,/Live GPS/);assert.match(html,/Blackspot Alert/);assert.match(html,/Family Live/);assert.match(html,/Crash Detection/);assert.match(html,/Offline Mode/);assert.match(html,/class="switch"/);assert.match(html,/toggleGPS/);assert.match(html,/simulateCrash/);assert.match(html,/serviceWorker/)});
test('v9 uyir life ai chatbot',()=>{assert.match(html,/Life AI/);assert.match(html,/lifeAnswer/);assert.match(html,/vomit/i);assert.match(html,/Hello/);assert.match(html,/speakLast/);assert.match(html,/Local knowledge guide/);assert.match(html,/108/)});
test('v11 full english ui and voice',()=>{assert.match(html,/Life AI — English/);assert.match(html,/English voice/);assert.match(html,/en-IN/);assert.doesNotMatch(html,/Tanglish|Vanakkam|ta-IN|ml-IN|hi-IN/);assert.doesNotMatch(html,/[\u0B80-\u0BFF\u0D00-\u0D7F\u0900-\u097F]/)});
test('v11 live gps map marker and speed calculation',()=>{assert.match(html,/driveMap/);assert.match(html,/You Are Here/);assert.match(html,/gpsDot/);assert.match(html,/updateLiveMarkers/);assert.match(html,/calculateGpsSpeed/);assert.match(html,/calculated from GPS distance and time/);assert.match(html,/watchPosition/);assert.match(html,/accuracyCircle/)});
test('v11 big round speedometer limit instruction go slow voice',()=>{assert.match(html,/Current Speed/);assert.match(html,/class="speedo"/);assert.match(html,/needle/);assert.match(html,/limitSign/);assert.match(html,/Narrow road — 10 km\/h/);assert.match(html,/Do not go above/);assert.match(html,/GO SLOW/);assert.match(html,/testGoSlow/);assert.match(html,/Overspeed Alerts/)});
