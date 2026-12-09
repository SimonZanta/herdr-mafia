# Copies the Mafia layout into Herdr (Windows) and switches to it.
$ErrorActionPreference = "Stop"

$src = $PSScriptRoot
if ($env:HERDR_APP_HOME) { $dest = $env:HERDR_APP_HOME }
elseif ($env:XDG_CONFIG_HOME) { $dest = Join-Path $env:XDG_CONFIG_HOME "herdr-app" }
else { $dest = Join-Path $HOME ".config\herdr-app" }

if (-not (Test-Path $dest)) {
  Write-Error "Herdr's folder $dest wasn't found. Start Herdr once, or set HERDR_APP_HOME."
}

New-Item -ItemType Directory -Force -Path "$dest\layouts", "$dest\themes", "$dest\mods" | Out-Null
Copy-Item "$src\layouts\mafia.json", "$src\layouts\mafia.svg" "$dest\layouts\" -Force
Copy-Item "$src\themes\mafia.json" "$dest\themes\" -Force
if (Test-Path "$dest\mods\mafia") { Remove-Item "$dest\mods\mafia" -Recurse -Force }
Copy-Item "$src\mods\mafia" "$dest\mods\mafia" -Recurse

# The crewmen speak for themselves: Herdr's own alert sound becomes silence.
$settings = Join-Path $dest "settings.json"
if (Test-Path $settings) {
  $s = Get-Content $settings -Raw | ConvertFrom-Json
  if (-not $s.sounds) { $s | Add-Member -NotePropertyName sounds -NotePropertyValue ([pscustomobject]@{}) }
  $s.sounds | Add-Member -NotePropertyName done -NotePropertyValue "mods/mafia/sounds/ticho.mp3" -Force
  $s.sounds | Add-Member -NotePropertyName blocked -NotePropertyValue "mods/mafia/sounds/ticho.mp3" -Force
  [IO.File]::WriteAllText($settings, ($s | ConvertTo-Json -Depth 20))
}

if (Get-Command herdr-app -ErrorAction SilentlyContinue) {
  herdr-app do layout.switch --name mafia | Out-Null
}

Write-Host "Installed to $dest"
Write-Host "In Herdr pick `"Rodina`" in Settings > Look, or press Ctrl+Shift+L."
