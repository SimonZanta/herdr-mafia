<p align="center">
  <img src="preview.png" alt="Mafia: a Herdr layout" width="100%">
</p>

<p align="center">
  <b>A Mafia look for Herdr.</b><br>
  Terminals and agents run from Salieri's Bar, Lost Heaven 1930. In English or Czech.
</p>

<p align="center">
  <a href="README.cs.md">Česky</a> · English
</p>

<p align="center">
  <a href="https://github.com/SimonZanta/herdr-mafia/actions/workflows/test.yml"><img src="https://github.com/SimonZanta/herdr-mafia/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
</p>

<p align="center">
  <img src="docs/images/screenshot.png" alt="The Mafia look in Herdr" width="100%">
</p>

## What's in it

<table>
  <tr>
    <td width="64"><img src="mods/mafia/img/portraits/salieri.png" width="48" alt=""></td>
    <td><b>You're the Don</b><br>Don Salieri sits at the top, with today's date in 1930. When an agent needs you, you see who wants a word.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/tommy.png" width="48" alt=""></td>
    <td><b>The family</b><br>Every agent becomes one of the boys: Tommy, Paulie, Sam, Ralph, Vincenzo, Frank or Luigi, portrait included. He keeps the name for as long as the agent runs.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/paulie.png" width="48" alt=""></td>
    <td><b>The map of Lost Heaven</b><br>At the bottom is the city map, and the boys drive around it. Whoever's working drives the roads. Whoever has nothing to do stands still with an orange <b>?</b>, and whoever needs you flashes a red <b>!</b>.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/ralph.png" width="48" alt=""></td>
    <td><b>Lines from the game</b><br>The bottom bar quotes the characters, a new line every two minutes. "H-h-here's your c-c-coffee." And when an agent needs you or is done, his man speaks up in his own voice from the Czech dub: five lines each, picked at random.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/frank.png" width="48" alt=""></td>
    <td><b>Territories and chapters</b><br>Spaces are territories, every tab carries the portrait and name of whoever works in it, and the pane header says who's on the job.</td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/mapa.gif" alt="The boys driving around the map of Lost Heaven" width="100%">
</p>

## Installation

You need [Herdr](https://herdr.dev), started at least once. Download this repo, then:

**Linux or macOS**

```sh
./install.sh
```

**Windows** (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

The script copies the look into Herdr's folder (`~/.config/herdr-app`, or `HERDR_APP_HOME` if you have it set) and switches to it. To pick it by hand, choose **Rodina** in Herdr under Settings > Look, or press Ctrl+Shift+L. To update, run the script again.

## Language and voices

The look has two options in Settings > Look: **Jazyk / Language** (Czech or English) and **Hlasy / Voices**, which turns the voice lines off completely. The voices are Czech in both languages.

## Fonts

The look ships its own fonts so it looks the same everywhere: Linux Libertine, C059, Nimbus Mono PS and IBM Plex Mono. Their licences are in [mods/mafia/fonts](mods/mafia/fonts).

## Art and voices

The logo, portraits, backdrop, map and voice lines from the Czech dub come from *Mafia: The City of Lost Heaven* (2002) and belong to 2K. Mafia is a trademark of 2K. This is a non-commercial fan look for personal use, not official, and has nothing to do with 2K. The MIT licence does not cover them. If you hold the rights and object, write to me and I'll remove them.
