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

if (Get-Command herdr-app -ErrorAction SilentlyContinue) {
  herdr-app do layout.switch --name mafia | Out-Null
}

Write-Host "Installed to $dest"
Write-Host "In Herdr pick `"Rodina`" in Settings > Look, or press Ctrl+Shift+L."
