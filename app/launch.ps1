# Mở app TOEIC: bật server nội bộ (nếu chưa chạy) rồi mở cửa sổ app riêng (Edge/Chrome chế độ app).
$Root = Split-Path -Parent $PSScriptRoot
$Port = 5173
$Url = "http://127.0.0.1:$Port/"

function Test-Server {
  try { $c = [System.Net.Sockets.TcpClient]::new(); $c.Connect('127.0.0.1', $Port); $c.Close(); return $true } catch { return $false }
}

if (-not (Test-Server)) {
  $py = Get-Command python -ErrorAction SilentlyContinue
  if (-not $py) { $py = Get-Command py -ErrorAction SilentlyContinue }
  if ($py -and $py.Source -notmatch 'WindowsApps') {
    Start-Process -WindowStyle Hidden -FilePath $py.Source -ArgumentList @('-m', 'http.server', "$Port", '--bind', '127.0.0.1', '--directory', "`"$Root`"")
  } else {
    Start-Process -WindowStyle Hidden -FilePath 'powershell.exe' -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$PSScriptRoot\serve.ps1`"", '-Root', "`"$Root`"", '-Port', "$Port")
  }
  for ($i = 0; $i -lt 40 -and -not (Test-Server); $i++) { Start-Sleep -Milliseconds 150 }
}

$browsers = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$exe = $browsers | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if ($exe) { Start-Process -FilePath $exe -ArgumentList @("--app=$Url", '--window-size=1280,860') }
else { Start-Process $Url }
