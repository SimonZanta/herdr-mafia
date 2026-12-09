# Installs twice into a throwaway Herdr folder, then checks the settings and that every file arrived.
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot
$dest = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid())
New-Item -ItemType Directory $dest | Out-Null
'{"theme": "dark", "sounds": {"enabled": true}}' | Set-Content "$dest\settings.json"

$env:HERDR_APP_HOME = $dest
& "$root\install.ps1" | Out-Null
& "$root\install.ps1" | Out-Null

$s = Get-Content "$dest\settings.json" -Raw | ConvertFrom-Json
if ($s.theme -ne "dark") { throw "theme lost: $($s | ConvertTo-Json)" }
if ($s.sounds.enabled -ne $true) { throw "sounds.enabled lost: $($s | ConvertTo-Json)" }
if ($s.sounds.done -ne "mods/mafia/sounds/ticho.mp3") { throw "sounds.done: $($s | ConvertTo-Json)" }
if ($s.sounds.blocked -ne "mods/mafia/sounds/ticho.mp3") { throw "sounds.blocked: $($s | ConvertTo-Json)" }

$want = Get-ChildItem "$root\mods\mafia" -Recurse -File | ForEach-Object { $_.FullName.Substring("$root\mods\mafia".Length) }
$got = Get-ChildItem "$dest\mods\mafia" -Recurse -File | ForEach-Object { $_.FullName.Substring("$dest\mods\mafia".Length) }
$diff = Compare-Object $want $got
if ($diff) { throw "mods\mafia differs: $($diff | Out-String)" }
Get-Content "$dest\layouts\mafia.json" -Raw | ConvertFrom-Json | Out-Null
Get-Content "$dest\themes\mafia.json" -Raw | ConvertFrom-Json | Out-Null

Write-Host "ok"
