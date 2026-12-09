# Mafia

Herdr as Salieri's Bar in Lost Heaven, 1930, from *Mafia: The City of Lost Heaven* (2002). The interface is in English or Czech, picked in the look's options. Spaces are territories, tabs are chapters, and every agent gets one of the boys from the Family: his portrait, his name and his voice from the Czech dub. A newspaper masthead with Don Salieri runs across the top, a map of Lost Heaven sits at the bottom with the agents slowly driving its roads, and a last line carries quotes from the game and a clock.

![Mafia](preview.png)

## What you see

Top to bottom (English text shown; Czech in brackets where it matters):

- **Masthead** (66 px, drags the window), background `#060403d8` with a 1px `border` line under it:
  - left, the Mafia logo (`img/logo.png`, 150×44);
  - next to it "Salieri's Bar" (Linux Libertine Display O, 20 px) and under it "Lost Heaven, December 9, 1930" (Nimbus Mono PS, 12 px, `dim`): today's day and month, the year always 1930;
  - right, "Don Salieri" (14 px) over a line saying who wants a word with him, and the Don's 40 px portrait;
  - four 26 px buttons: sidebar, "Ask Frank" (palette), "New territory", "Vincenzo's armory" (settings);
  - on systems with their own window buttons, also minimize, maximize and close.
- **Body**, a row:
  - **Sidebar** (264 px, 44–480, 1 px divider turning `accent` on hover), a column of two equal blocks (min. 90 px):
    - **TERRITORIES** (ÚZEMÍ): spaces in 44 px rows. A 3px gold bar on the left of the shown one. Name 14 px, under it in typewriter "machine · branch · 3 chapters". Status dot on the right.
    - **THE FAMILY** (RODINA) with the agent count: agents in 56 px rows. 40 px portrait, name in bold and role in typewriter ("ex-cabbie"), "program: task title" and the status in words. Empty list: "The bar is empty. Ralph is waiting in the garage for work."
  - **Work**, a column (8 px padding):
    - **Chapters** (40 px, drags the window): the shown space's tabs. A tab with an agent has his 26 px portrait and his name in caps (TOMMY), otherwise the program icon and "CHAPTER n". Under it the tab name, 13 px, max. 180 px. The active tab has a `selected` background and a 2px gold underline. On the right `+` (Ralph's garage), "Files", "Changes" and "Map".
    - **Sheet** (1px `#4a3624` frame): the active tab with its panes. Panes have a `#0d0907c8` background, 3 px gap, `#3a2a1c` border, `accent` when focused, veil 0.25. The pane header (30 px) is a "dossier": 22 px portrait, name in caps (or GARAGE for a shell, DOSSIER otherwise), program, folder and branch, status. On hover: split right/down, zoom and close. On the right a hidden 368 px panel (280–900) with Files and Changes, background `#0d0907e6`.
    - **Map** (320 px, 180–700, divider above it, `#4a3624` frame): heading "LOST HEAVEN" with "n in town". On the left the sepia map (`img/mapa.jpg`, ratio 200:86) at full height, on the right the agents: 30 px portrait, name, "space · chapter n" and the status in caps in its color. Empty: "Nobody's in town."
- **Ticker** (28 px), typewriter 12.5 px: 20 px portrait, a quote, the counts "2 on a job · 1 done · 4 in the family" and the clock HH:MM in gold.

The whole window's background is the photo of the bar (`img/bar.jpg`, cover). Every bar is translucent (`#0a0705b0`, deeper `#060403d8`) so the bar shows through. Terminals have opacity 0, IBM Plex Mono 14 px, padding 6×14. The UI font is C059, headings Linux Libertine Display O, labels Nimbus Mono PS. A section heading is 34 px, typewriter 13 px bold gold under a thin rule, like the game's menus.

Theme `mafia`: canvas `#0b0806`, surface `#1d1610`, border `#4a3624`, text `#e9ddc2`, `muted` `#bcaa88`, `dim` `#83704f`, gold `accent` and `working` `#d4a94e`, `blocked` `#c8382c`, `done` `#86a05e`, selection `#3b2a1c`.

## How it behaves

- **The boys:** the Family is Tommy, Paulie, Sam, Ralph, Vincenzo, Frank and Luigi; the boss is Don Salieri. A new agent gets the first free one and keeps him while it runs. The eighth agent and on is an "Associate" with an initial instead of a portrait.
- **Statuses:**
  - `working`: "On a job", a 12 px gold spinner;
  - `blocked`: "Wants a word", a pulsing (1.2 s) red stamp "WANTS A WORD" in the pane header, a pulsing red dot elsewhere. The masthead says "Paulie wants a word with you, Don." in pulsing red, and the Don's portrait gets a gold frame;
  - `done`: "Taken care of", a green dot;
  - `idle`: "Off duty", no mark.
- **Order in THE FAMILY:** pinned, then who wants a word, who's done, who's working, who's off duty, newest first. Herdr gets the same order (`setAgentOrder`).
- **Look options** (Settings > Look): **Jazyk / Language** `language` (`cs` default, `en`) switches every text, ticker quotes included, without a restart; **Hlasy / Voices** `voices` (on by default) turns the voices off. The mod reads them with `layoutOptions()`.
- **Voices:** when an agent turns `blocked` or `done` and voices are on, one of his boy's five lines plays at random, in Czech in both languages. Herdr's own sound points at silence so two don't play.
- **Map:** every agent is a car, a 24 px portrait in a frame of its status color (idle in orange `#d9822b`). It appears at a random spot on a road. Every 3 s it moves one cell, smoothly (3 s linear transition): straight on 85% of the time, otherwise a random turn, turning back only at a dead end. An agent off duty stands still with an orange "?" badge. One who wants a word drives, pulses and has a red "!". Clicking a car or a row focuses the agent; tooltip "Tommy: On a job".
- **Ticker:** when someone wants a word, "Paulie: “Don Salieri, I need to talk to you.”" in pulsing red; otherwise when someone is done, "Tommy: “It's taken care of, Don Salieri.”"; a click focuses that agent. Otherwise a quote from the game by whoever said it, the next of eighteen every two minutes.
- **Clicks:** a territory selects the space, right click opens the space menu. A chapter selects the tab, double click renames, right click opens the menu, the × on the active one closes it. Files/Changes open the panel on the right, a second click closes it. Map shows or hides the bottom strip. An agent in THE FAMILY focuses the agent, a pane header focuses the pane.

## Built from

- **Layout `layouts/mafia.json`**: column `root` (`titlebar: none`, `theme: mafia`, background `bar.jpg`, `preview: layouts/mafia.svg`):
  - `masthead`;
  - row `body` (not resizable) with column `sidebar` (`spaces`, `agents`) and column `work` (`tabs`; row `sheet` with block `main`, `content.tab: active`, and a hidden column `panel` with stack `panel-body` of the shipped mods `files` and `changes` with `bare: true`; block `map`);
  - `ticker`.
- **Mod `mods/mafia`**, one mod in roles through `props.role`: `masthead`, `territories`, `crew`, `jobs`, `dossier` (pane header through `pane.header`), `ticker`, `map`. `kit.js` holds the Family, every text in Czech and English (`text()`), the portrait, the heading and the status mark.
- **Herdr:** `layoutOptions`, `agents`, `spaces`, `panes`, `layout`, `theme`, `window`, `home`, `shared`/`setShared` (`mafia.crew`: address → boy; also reads `workspace.panels`), `setAgentOrder`, `playSound`, `openOverlay` (`menu`, `new-menu`), `run` with `agent.focus`, `pane.focus`, `pane.split`, `pane.zoom`, `pane.close`, `space.new`, `space.select`, `tab.select`, `tab.rename`, `tab.close`, `layout.show`, `layout.hide`, `layout.select`, `layout.toggle`, `app.palette`, `app.settings`, `window.minimize`, `window.maximize`, `window.close`. Icons from the shipped `workspace-chrome`, `pane`, `files`, `changes` and `tabs`.
- **Roads:** `roads.js` is the road cells on a 200×86 grid (2,715 cells), taken from the red roads on the map. Bridges join the islands, so it's one network.
- **Art:** `img/bar.jpg` (1920×1080), `img/logo.png`, `img/mapa.jpg` (1000×430, sepia), `img/portraits/<key>.png` (160×160, eight characters), `sounds/<key>/1–5.mp3` (lines from the Czech dub, 1.8–8.2 s, with 300 ms of silence before and 400 ms after) and `sounds/ticho.mp3` (0.2 s of silence). Fonts in `fonts/`: Linux Libertine, C059, Nimbus Mono PS and IBM Plex Mono, with their licences.
- **Install:** `install.sh` and `install.ps1` copy the layout, theme and mod, and set `sounds.done` and `sounds.blocked` in `settings.json` to `mods/mafia/sounds/ticho.mp3`.
- It runs no programs, doesn't touch the network and reads no files outside its folder.

## Watch out

- The game's lines have no silence at the start or end, so the player clips them. Each needs a short fade in and out (10 ms and 40 ms) and silence around it.
- Without pointing Herdr's sound at silence, every change plays twice.
- Voices start on the second render: the first only remembers the statuses, so startup doesn't play seven lines at once.
- A car must not move on every render or it jumps. Only the 3 s timer moves it, with a `left`/`top` transition of the same length.
- The map's size comes from the `map` node's `size.px` (height minus the 35 px heading), its width from the 200:86 ratio. Dragging the divider recomputes it.
- Czech plurals: 1 kapitola, 2–4 kapitoly, 5 kapitol.
- Agents put a status glyph at the start of their title; THE FAMILY strips it from the task title.
- A program without a title leaves the terminal's address ("t16") as its title; the pane header doesn't take that as a name.
- Without the bar photo and portraits nothing breaks: a portrait shows an initial.
- The Family has seven men. More agents at once don't get a face or a voice.

## Done when

- `herdr-app check` passes and `layout.switch {"name": "mafia"}` shows the masthead, TERRITORIES, THE FAMILY, chapters, sheet, map and ticker.
- The masthead shows today's date with the year 1930.
- The first new agent gets Tommy, the second Paulie, and their portrait and name are on the tab, the pane header and in THE FAMILY.
- An agent who wants a word is first in THE FAMILY, the masthead names him in red, he has a red "!" on the map and his voice plays.
- An agent off duty stands still on the map with an orange "?"; a working one moves one road cell every 3 s and never drives into the water.
- The Map button hides and shows the bottom strip; Files and Changes open and close the panel on the right.
- With `language` set to `en`, every text is English; set to `cs`, Czech.
- `sh tests/test.sh` prints `ok`.
