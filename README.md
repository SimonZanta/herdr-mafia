<p align="center">
  <img src="mods/mafia/img/logo.png" alt="Mafia" width="300">
</p>

<p align="center">
  <b>A Mafia layout for Herdr.</b><br>
  Your terminals and agents, run from Salieri's bar in Lost Heaven, 1930. In Czech.
</p>

<p align="center">
  <img src="docs/images/screenshot.png" alt="The Mafia layout in Herdr" width="100%">
</p>

## What's inside

<table>
  <tr>
    <td width="64"><img src="mods/mafia/img/portraits/salieri.png" width="48" alt=""></td>
    <td><b>You're the Don</b><br>The masthead shows Don Salieri and the date in 1930. When an agent needs you, it says who wants a word.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/tommy.png" width="48" alt=""></td>
    <td><b>The family</b><br>Every agent becomes one of the boys: Tommy, Paulie, Sam, Ralph, Vincenzo, Frank or Luigi, with his portrait. He keeps the name for as long as the agent runs.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/ralph.png" width="48" alt=""></td>
    <td><b>Lines from the game</b><br>The bottom bar quotes the characters, a new line every two minutes. „T-t-tady máš t-t-tvoje k-k-kafe.“</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/frank.png" width="48" alt=""></td>
    <td><b>Territories and chapters</b><br>Spaces are territories, each tab carries the portrait and name of the man working in it, and each pane header says who's on the job.</td>
  </tr>
</table>

## Install

You need [Herdr](https://herdr.dev) and to have started it once. Download this repo, then:

**Linux or macOS**

```sh
./install.sh
```

**Windows** (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

The script copies the layout into Herdr's folder (`~/.config/herdr-app`, or `HERDR_APP_HOME` if you set it) and switches to it. To switch by hand, pick **Rodina** in Settings > Look, or press Ctrl+Shift+L. Run the script again to update.

## Fonts

The layout brings its own fonts, so it looks the same everywhere: Linux Libertine, C059, Nimbus Mono PS and IBM Plex Mono. Their licenses are in [mods/mafia/fonts](mods/mafia/fonts).

## The art

The logo, portraits and backdrop come from *Mafia: The City of Lost Heaven* (2002) and belong to 2K. This is a personal fan layout, not an official one.
