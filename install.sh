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

# The crewmen speak for themselves: Herdr's own alert sound becomes silence.
if command -v python3 >/dev/null 2>&1 && [ -f "$dest/settings.json" ]; then
  python3 - "$dest/settings.json" <<'EOF'
import json, sys
p = sys.argv[1]
d = json.load(open(p, encoding="utf-8"))
d.setdefault("sounds", {}).update({"done": "mods/mafia/sounds/ticho.mp3", "blocked": "mods/mafia/sounds/ticho.mp3"})
json.dump(d, open(p, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
EOF
fi

if command -v herdr-app >/dev/null 2>&1; then
  herdr-app do layout.switch --name mafia >/dev/null 2>&1 || true
fi

echo "Installed to $dest"
echo "In Herdr pick \"Rodina\" in Settings > Look, or press Ctrl+Shift+L."
