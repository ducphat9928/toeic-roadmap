# Tạo lối tắt "TOEIC 20 tuần" trên Desktop và Start Menu (chỉ cho tài khoản hiện tại, không cần quyền admin).
$launch = Join-Path $PSScriptRoot 'launch.ps1'
$icon = Join-Path (Split-Path -Parent $PSScriptRoot) 'icons\app.ico'
$shell = New-Object -ComObject WScript.Shell
$targets = @(
  [Environment]::GetFolderPath('Desktop'),
  (Join-Path ([Environment]::GetFolderPath('StartMenu')) 'Programs')
)
foreach ($dir in $targets) {
  $final = Join-Path $dir 'TOEIC 20 tuần.lnk'
  $tmp = Join-Path $dir 'TOEIC-20-tuan.tmp.lnk'   # WScript.Shell không lưu được tên có dấu → lưu tạm rồi đổi tên
  $lnk = $shell.CreateShortcut($tmp)
  $lnk.TargetPath = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
  $lnk.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$launch`""
  $lnk.WorkingDirectory = $PSScriptRoot
  $lnk.IconLocation = "$icon,0"
  $lnk.Description = 'TOEIC 20 tuần — Lộ trình ôn luyện'
  $lnk.WindowStyle = 7
  $lnk.Save()
  Move-Item -LiteralPath $tmp -Destination $final -Force
  Write-Output "Đã tạo: $final"
}
