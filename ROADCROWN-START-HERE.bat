@echo off
cd /d %~dp0
echo RoadCrown AI starting at http://localhost:3500
start http://localhost:3500
node server.mjs
pause
