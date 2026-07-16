@echo off
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js neni nainstalovany.
  echo Nainstalujte aktualni LTS verzi z https://nodejs.org/ a soubor spustte znovu.
  pause
  exit /b 1
)

echo Spoustim lokalni ukazku Prevys na http://localhost:3000
echo Ukazku ukoncite stiskem Ctrl + C nebo zavrenim tohoto okna.

start "" http://localhost:3000
set PORT=3000
set HOSTNAME=localhost
node server.js
pause
