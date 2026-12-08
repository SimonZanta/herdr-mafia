#!/bin/sh
# Copies the Mafia layout into Herdr (Linux and macOS) and switches to it.
set -e

src="$(cd "$(dirname "$0")" && pwd)"
dest="${HERDR_APP_HOME:-${XDG_CONFIG_HOME:-$HOME/.config}/herdr-app}"

if [ ! -d "$dest" ]; then
  echo "Herdr's folder $dest wasn't found. Start Herdr once, or set HERDR_APP_HOME." >&2
  exit 1
fi

mkdir -p "$dest/layouts" "$dest/themes" "$dest/mods"
cp "$src/layouts/mafia.json" "$src/layouts/mafia.svg" "$dest/layouts/"
cp "$src/themes/mafia.json" "$dest/themes/"
rm -rf "$dest/mods/mafia"
cp -R "$src/mods/mafia" "$dest/mods/mafia"

if command -v herdr-app >/dev/null 2>&1; then
  herdr-app do layout.switch --name mafia >/dev/null 2>&1 || true
fi

echo "Installed to $dest"
echo "In Herdr pick \"Rodina\" in Settings > Look, or press Ctrl+Shift+L."
