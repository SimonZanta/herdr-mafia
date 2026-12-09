#!/bin/sh
# Installs twice into a throwaway Herdr folder, then checks the settings and that every crewman has his face and voice.
cd "$(dirname "$0")/.."
herdr_home="$(mktemp -d)"
crewmen=$(sed -n 's/^  { key: "\([a-z]*\)".*/\1/p' mods/mafia/kit.js)

# Settings the user already has: the installer must keep them.
echo '{"theme": "dark", "sounds": {"enabled": true}}' > "$herdr_home/settings.json"

# Install twice: a second run must not break anything. PATH leaves out herdr-app, so a local run doesn't switch the open Herdr.
HERDR_APP_HOME="$herdr_home" PATH=/usr/bin:/bin sh install.sh >/dev/null || { echo "first install failed"; exit 1; }
HERDR_APP_HOME="$herdr_home" PATH=/usr/bin:/bin sh install.sh >/dev/null || { echo "second install failed"; exit 1; }

# The user's theme survives, and Herdr's own alert sound is replaced by silence so only the crewmen speak.
python3 - "$herdr_home/settings.json" <<'PY' || exit 1
import json, sys
settings = json.load(open(sys.argv[1]))
assert settings["theme"] == "dark", f"theme lost: {settings}"
assert settings["sounds"] == {"enabled": True, "done": "mods/mafia/sounds/ticho.mp3", "blocked": "mods/mafia/sounds/ticho.mp3"}, f"wrong sounds: {settings}"
PY

# The installed mod is an exact copy of the repo's.
diff -r mods/mafia "$herdr_home/mods/mafia" || { echo "installed mod differs from the repo"; exit 1; }

# The layout and theme are valid JSON.
python3 -m json.tool "$herdr_home/layouts/mafia.json" >/dev/null || { echo "layouts/mafia.json is not valid JSON"; exit 1; }
python3 -m json.tool "$herdr_home/themes/mafia.json" >/dev/null || { echo "themes/mafia.json is not valid JSON"; exit 1; }

# Every image the layout and the mod code point at was installed.
for file in $(grep -oh '"\(layouts\|mods/mafia\)/[^"$]*"' layouts/mafia.json mods/mafia/*.js | tr -d '"' | sort -u); do
  test -f "$herdr_home/$file" || { echo "missing $file"; exit 1; }
done

# The don and every crewman have a portrait.
for crewman in salieri $crewmen; do
  test -f "$herdr_home/mods/mafia/img/portraits/$crewman.png" || { echo "missing portrait of $crewman"; exit 1; }
done

# Every crewman has five voice lines, and each one plays.
for crewman in $crewmen; do
  for line in 1 2 3 4 5; do
    clip="mods/mafia/sounds/$crewman/$line.mp3"
    ffmpeg -v error -i "$herdr_home/$clip" -f null - || { echo "$clip is missing or doesn't play"; exit 1; }
  done
done

# The silence that replaces Herdr's alert plays too.
ffmpeg -v error -i "$herdr_home/mods/mafia/sounds/ticho.mp3" -f null - || { echo "ticho.mp3 is missing or doesn't play"; exit 1; }

echo "ok"
