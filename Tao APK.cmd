@echo off
setlocal
set "SDK=%LOCALAPPDATA%\toeic-android-sdk"
set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "PATH=%JAVA_HOME%\bin;%PATH%"

if not exist "%SDK%\build-tools\34.0.0\aapt2.exe" goto install
if not exist "%SDK%\platforms\android-34\android.jar" goto install
goto build

:install
echo ============================================================
echo  Lan dau: tai Android SDK (platform 34 + build-tools 34, ~150 MB)
echo  Ban se thay giay phep Android SDK cua Google.
echo  Doc va go  y  roi Enter neu dong y.
echo ============================================================
call "%SDK%\cmdline-tools\latest\bin\sdkmanager.bat" --sdk_root="%SDK%" "platforms;android-34" "build-tools;34.0.0"
if errorlevel 1 goto fail

:build
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0android\build-apk.ps1"
if errorlevel 1 goto fail
echo.
echo File APK: %~dp0TOEIC-20-tuan.apk
echo Chep file nay sang dien thoai (Zalo/Drive/cap USB) roi mo de cai.
pause
exit /b 0

:fail
echo.
echo Co loi - chup man hinh gui lai nhe.
pause
exit /b 1
