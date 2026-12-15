# Build APK "TOEIC 20 tuan" khong can Gradle / Android Studio.
# Can: JDK 17 + Android SDK (platforms;android-34, build-tools;34.0.0) trong %LOCALAPPDATA%\toeic-android-sdk
$ErrorActionPreference = 'Stop'

$root  = Split-Path $PSScriptRoot -Parent          # thu muc toeic-roadmap
$and   = $PSScriptRoot
$sdk   = Join-Path $env:LOCALAPPDATA 'toeic-android-sdk'
$bt    = Join-Path $sdk 'build-tools\34.0.0'
$jar   = Join-Path $sdk 'platforms\android-34\android.jar'
$jdk   = 'C:\Program Files\Java\jdk-17'
$env:JAVA_HOME = $jdk
$env:Path = "$jdk\bin;$env:Path"

foreach ($p in @($bt, $jar)) { if (-not (Test-Path $p)) { throw "Thieu $p - hay cai platforms;android-34 va build-tools;34.0.0 bang sdkmanager." } }

$out = Join-Path $and 'build'
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Force "$out\assets\www", "$out\classes", "$out\dex", "$out\res" | Out-Null

Write-Host '1/7 Chep giao dien web vao assets...'
foreach ($f in @('index.html', 'manifest.webmanifest')) { Copy-Item (Join-Path $root $f) "$out\assets\www\" }
foreach ($d in @('css', 'js', 'img', 'icons')) { Copy-Item (Join-Path $root $d) "$out\assets\www\$d" -Recurse }
# giọng AI thu sẵn (tools/make-voices.py): chỉ chép khi đã có
# mã đồng bộ (sync-key.txt, không lên GitHub) → app tự bật đồng bộ khi cài
$sk = Join-Path $root 'sync-key.txt'
if (Test-Path $sk) {
  $key = (Get-Content $sk -Raw).Trim()
  [IO.File]::WriteAllText("$out\assets\www\js\sync-preset.json", '{"key":"' + $key + '"}', (New-Object Text.UTF8Encoding $false))
}
$vm = Join-Path $root 'audio\manifest.json'
if (Test-Path $vm) {
  New-Item -ItemType Directory -Force "$out\assets\www\audio" | Out-Null
  Copy-Item $vm "$out\assets\www\audio\"
  foreach ($v in (Get-Content $vm -Raw -Encoding UTF8 | ConvertFrom-Json).voices) { Copy-Item (Join-Path $root "audio\$v") "$out\assets\www\audio\$v" -Recurse }
}

Write-Host '2/7 Tai nguyen + icon...'
Copy-Item "$and\res\*" "$out\res" -Recurse
foreach ($m in @(@('mipmap-xhdpi', 'icon-192.png'), @('mipmap-xxhdpi', 'icon-192.png'), @('mipmap-xxxhdpi', 'icon-512.png'))) {
  New-Item -ItemType Directory -Force "$out\res\$($m[0])" | Out-Null
  Copy-Item (Join-Path $root "icons\$($m[1])") "$out\res\$($m[0])\ic_launcher.png"
}

Write-Host '3/7 aapt2 compile + link...'
& "$bt\aapt2.exe" compile --dir "$out\res" -o "$out\res.zip"
if ($LASTEXITCODE) { throw 'aapt2 compile loi' }
& "$bt\aapt2.exe" link -I $jar --manifest "$and\AndroidManifest.xml" -A "$out\assets" `
  --min-sdk-version 24 --target-sdk-version 34 -o "$out\unsigned.apk" "$out\res.zip"
if ($LASTEXITCODE) { throw 'aapt2 link loi' }

Write-Host '4/7 javac...'
$argLines = @('-encoding', 'UTF-8', '-source', '8', '-target', '8', '-Xlint:-options', '-classpath', "`"$($jar -replace '\\','/')`"", '-d', "`"$("$out\classes" -replace '\\','/')`"")
$argLines += Get-ChildItem "$and\src" -Recurse -Filter *.java | ForEach-Object { "`"$($_.FullName -replace '\\','/')`"" }
Set-Content -Path "$out\javac.args" -Value $argLines -Encoding ascii
& "$jdk\bin\javac.exe" "@$out\javac.args"
if ($LASTEXITCODE) { throw 'javac loi' }

Write-Host '5/7 d8 (dex)...'
$cls = Get-ChildItem "$out\classes" -Recurse -Filter *.class | ForEach-Object FullName
& "$bt\d8.bat" --release --min-api 24 --lib $jar --output "$out\dex" @cls
if ($LASTEXITCODE) { throw 'd8 loi' }

# Them classes.dex vao apk (python zipfile)
$py = @"
import sys, zipfile, os
src, dex = sys.argv[1], sys.argv[2]
tmp = src + '.tmp'
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, 'w') as zout:
    for info in zin.infolist():
        data = zin.read(info.filename)
        ct = zipfile.ZIP_STORED if (info.compress_type == zipfile.ZIP_STORED or info.filename == 'resources.arsc') else zipfile.ZIP_DEFLATED
        zi = zipfile.ZipInfo(info.filename, date_time=(2026, 1, 1, 0, 0, 0))
        zi.compress_type = ct
        zi.external_attr = info.external_attr
        zout.writestr(zi, data)
    zi = zipfile.ZipInfo('classes.dex', date_time=(2026, 1, 1, 0, 0, 0))
    zi.compress_type = zipfile.ZIP_DEFLATED
    zout.writestr(zi, open(dex, 'rb').read())
os.replace(tmp, src)
"@
$pyFile = "$out\adddex.py"
Set-Content -Path $pyFile -Value $py -Encoding ascii
python $pyFile "$out\unsigned.apk" "$out\dex\classes.dex"
if ($LASTEXITCODE) { throw 'them classes.dex loi' }

Write-Host '6/7 zipalign...'
& "$bt\zipalign.exe" -p -f 4 "$out\unsigned.apk" "$out\aligned.apk"
if ($LASTEXITCODE) { throw 'zipalign loi' }

Write-Host '7/7 Ky APK...'
# Khoa ky giu co dinh de cai ban moi de len ban cu (giu du lieu). DUNG XOA 2 file nay.
$ks = "$and\toeic-release.jks"
$passFile = "$and\keystore-pass.txt"
if (-not (Test-Path $ks)) {
  $pass = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 24 | ForEach-Object { [char]$_ })
  Set-Content -Path $passFile -Value $pass -Encoding ascii -NoNewline
  & "$jdk\bin\keytool.exe" -genkeypair -keystore $ks -alias toeic -keyalg RSA -keysize 2048 -validity 10000 `
    -storepass $pass -keypass $pass -dname 'CN=TOEIC 20 tuan, O=Personal, C=VN'
  if ($LASTEXITCODE) { throw 'keytool loi' }
}
$pass = (Get-Content $passFile -Raw).Trim()
$apk = Join-Path $root 'TOEIC-20-tuan.apk'
& "$bt\apksigner.bat" sign --ks $ks --ks-key-alias toeic --ks-pass "pass:$pass" --key-pass "pass:$pass" --out $apk "$out\aligned.apk"
if ($LASTEXITCODE) { throw 'apksigner loi' }
& "$bt\apksigner.bat" verify $apk
if ($LASTEXITCODE) { throw 'verify loi' }

$size = [math]::Round((Get-Item $apk).Length / 1MB, 1)
Write-Host "XONG: $apk ($size MB)" -ForegroundColor Green
