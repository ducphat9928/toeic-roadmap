@echo off
setlocal
cd /d "%~dp0"
set "DIST=%~dp0dist-web"
if exist "%DIST%" rmdir /s /q "%DIST%"
mkdir "%DIST%"
copy /y index.html "%DIST%\" >nul
copy /y manifest.webmanifest "%DIST%\" >nul
copy /y sw.js "%DIST%\" >nul
for %%D in (css js img icons audio) do xcopy /e /i /q /y "%%D" "%DIST%\%%D" >nul
rem wrangler.toml + thu muc functions\ (API dong bo) duoc dua len cung
call npx --yes wrangler@3 pages deploy --branch main --commit-dirty=true
echo.
echo Web: https://toeic-20-tuan.pages.dev
pause
