# Mafia

Herdr as Salieri's Bar in Lost Heaven, 1930, from *Mafia: The City of Lost Heaven* (2002). Every agent becomes one of the Family, with his portrait, name and a voice line from the Czech dub. In English or Czech.

![Mafia](preview.png)

## What you see

- **Masthead:** the Mafia logo, "Salieri's Bar, Lost Heaven" with today's date in 1930, and Don Salieri saying who wants a word with him.
- **Sidebar:** TERRITORIES (spaces) and THE FAMILY (agents, each with portrait, role and status).
- **Chapters:** the tabs, named after the agent's man (TOMMY), with Files, Changes and Map buttons.
- **Panes** with a "dossier" header: portrait, name, folder and branch.
- **Map of Lost Heaven** at the bottom, with the agents as cars on its roads.
- **Ticker:** quotes from the game and a clock.

Sepia over a photo of the bar: gold `#d4a94e`, red `#c8382c`, green `#86a05e` on `#0b0806`; C059, Linux Libertine and Nimbus Mono.

## How it behaves

- A new agent gets the first free man (Tommy, Paulie, Sam, Ralph, Vincenzo, Frank, Luigi) and keeps him.
- Statuses: On a job (spinner), Wants a word (pulsing red), Taken care of (green), Off duty.
- On Wants a word or Taken care of, the man says one of his five lines.
- On the map, working cars drive one road cell every 3 s; off duty ones stand with an orange "?", waiting ones pulse with a red "!".
- Look options: Language (`cs`/`en`) and Voices (on/off).

## Built from

`layouts/mafia.json` and one mod, `mods/mafia`, in roles: `masthead`, `territories`, `crew`, `jobs`, `dossier`, `ticker`, `map`. Roads in `roads.js`, art, sounds and fonts in the mod's folders. The installers point Herdr's own alert sound at silence. No network, no programs.

## Watch out

- Game clips need silence around them or the start and end get cut.
- Without silencing Herdr's sound, every alert plays twice.
- Cars move only on the timer, never on render.

## Done when

- `herdr-app check` passes and `sh tests/test.sh` prints `ok`.
- A waiting agent is first in THE FAMILY, has a red "!" on the map and speaks.
