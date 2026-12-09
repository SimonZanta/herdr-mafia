# Installs twice into a throwaway Herdr folder, then checks the settings and that every file arrived.
$ErrorActionPreference = "Stop"
$repo = Split-Path $PSScriptRoot
$herdrHome = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid())
New-Item -ItemType Directory $herdrHome | Out-Null

# Settings the user already has: the installer must keep them.
'{"theme": "dark", "sounds": {"enabled": true}}' | Set-Content "$herdrHome\settings.json"

# Install twice: a second run must not break anything.
$env:HERDR_APP_HOME = $herdrHome
& "$repo\install.ps1" | Out-Null
& "$repo\install.ps1" | Out-Null

# The user's settings survive, and Herdr's own alert sound is replaced by silence so only the crewmen speak.
$settings = Get-Content "$herdrHome\settings.json" -Raw | ConvertFrom-Json
if ($settings.theme -ne "dark") {
  throw "theme lost: $($settings | ConvertTo-Json)"
}
if ($settings.sounds.enabled -ne $true) {
  throw "sounds.enabled lost: $($settings | ConvertTo-Json)"
}
if ($settings.sounds.done -ne "mods/mafia/sounds/ticho.mp3") {
  throw "sounds.done not silenced: $($settings | ConvertTo-Json)"
}
if ($settings.sounds.blocked -ne "mods/mafia/sounds/ticho.mp3") {
  throw "sounds.blocked not silenced: $($settings | ConvertTo-Json)"
}

# The installed mod has exactly the repo's files.
$repoFiles = Get-ChildItem "$repo\mods\mafia" -Recurse -File | ForEach-Object { $_.FullName.Substring("$repo\mods\mafia".Length) }
$installedFiles = Get-ChildItem "$herdrHome\mods\mafia" -Recurse -File | ForEach-Object { $_.FullName.Substring("$herdrHome\mods\mafia".Length) }
$difference = Compare-Object $repoFiles $installedFiles
if ($difference) {
  throw "installed mod differs from the repo: $($difference | Out-String)"
}

# The layout and theme are valid JSON (ConvertFrom-Json throws if not).
Get-Content "$herdrHome\layouts\mafia.json" -Raw | ConvertFrom-Json | Out-Null
Get-Content "$herdrHome\themes\mafia.json" -Raw | ConvertFrom-Json | Out-Null

Write-Host "ok"
