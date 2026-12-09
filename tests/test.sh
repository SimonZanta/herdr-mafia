#!/bin/sh
# Installs twice into a throwaway Herdr folder, then checks the settings and that every crewman has his face and voice.
set -e
cd "$(dirname "$0")/.."
home="$(mktemp -d)"
echo '{"theme": "dark", "sounds": {"enabled": true}}' > "$home/settings.json"

HERDR_APP_HOME="$home" PATH=/usr/bin:/bin sh install.sh >/dev/null
HERDR_APP_HOME="$home" PATH=/usr/bin:/bin sh install.sh >/dev/null

python3 - "$home/settings.json" <<'PY'
import json, sys
s = json.load(open(sys.argv[1]))
assert s["theme"] == "dark", s
assert s["sounds"] == {"enabled": True, "done": "mods/mafia/sounds/ticho.mp3", "blocked": "mods/mafia/sounds/ticho.mp3"}, s
PY

diff -r mods/mafia "$home/mods/mafia"
python3 -m json.tool "$home/layouts/mafia.json" >/dev/null
python3 -m json.tool "$home/themes/mafia.json" >/dev/null

for f in $(grep -oh '"\(layouts\|mods/mafia\)/[^"$]*"' layouts/mafia.json mods/mafia/*.js | tr -d '"' | sort -u); do
  ls "$home/$f" >/dev/null
done

for c in salieri $(sed -n 's/^  { key: "\([a-z]*\)".*/\1/p' mods/mafia/kit.js); do
  ls "$home/mods/mafia/img/portraits/$c.png" >/dev/null
done

for c in $(sed -n 's/^  { key: "\([a-z]*\)".*/\1/p' mods/mafia/kit.js); do
  for n in 1 2 3 4 5; do
    ffmpeg -v error -i "$home/mods/mafia/sounds/$c/$n.mp3" -f null -
  done
done
ffmpeg -v error -i "$home/mods/mafia/sounds/ticho.mp3" -f null -

echo "ok"
