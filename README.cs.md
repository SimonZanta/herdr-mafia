<p align="center">
  <img src="preview.png" alt="Mafia: vzhled pro Herdr" width="100%">
</p>

<p align="center">
  <b>Mafia vzhled pro Herdr.</b><br>
  Terminály a agenti řízení ze Salieriho baru, Lost Heaven 1930. Česky nebo anglicky.
</p>

<p align="center">
  Česky · <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/SimonZanta/herdr-mafia/actions/workflows/test.yml"><img src="https://github.com/SimonZanta/herdr-mafia/actions/workflows/test.yml/badge.svg" alt="Testy"></a>
</p>

<p align="center">
  <img src="docs/images/screenshot.png" alt="Mafia vzhled v Herdru" width="100%">
</p>

## Co v tom je

<table>
  <tr>
    <td width="64"><img src="mods/mafia/img/portraits/salieri.png" width="48" alt=""></td>
    <td><b>Ty jsi don</b><br>Nahoře je Don Salieri a datum v roce 1930. Když tě některý agent potřebuje, dozvíš se, kdo s tebou chce mluvit.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/tommy.png" width="48" alt=""></td>
    <td><b>Rodina</b><br>Z každého agenta je jeden z chlapců: Tommy, Paulie, Sam, Ralph, Vincenzo, Frank nebo Luigi, i s portrétem. Jméno mu zůstane, dokud agent běží.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/paulie.png" width="48" alt=""></td>
    <td><b>Mapa Lost Heaven</b><br>Dole je mapa města a chlapci po ní jezdí. Kdo pracuje, jezdí po silnicích. Kdo nemá co dělat, stojí s oranžovým <b>?</b>, a kdo tě potřebuje, bliká červeným <b>!</b>.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/ralph.png" width="48" alt=""></td>
    <td><b>Hlášky ze hry</b><br>Dolní lišta cituje postavy, každé dvě minuty novou. „T-t-tady máš t-t-tvoje k-k-kafe.“ A když tě agent potřebuje nebo má hotovo, ozve se jeho chlapík vlastním hlasem z českého dabingu: pět hlášek na každého, vybraných náhodně.</td>
  </tr>
  <tr>
    <td><img src="mods/mafia/img/portraits/frank.png" width="48" alt=""></td>
    <td><b>Území a kapitoly</b><br>Prostory jsou území, každá karta nese portrét a jméno toho, kdo v ní dělá, a hlavička panelu říká, kdo je na akci.</td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/mapa.gif" alt="Chlapci jezdí po mapě Lost Heaven" width="100%">
</p>

## Instalace

Potřebuješ [Herdr](https://herdr.dev) a mít ho aspoň jednou spuštěný. Stáhni si tohle repo a pak:

**Linux nebo macOS**

```sh
./install.sh
```

**Windows** (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Skript zkopíruje vzhled do složky Herdru (`~/.config/herdr-app`, nebo `HERDR_APP_HOME`, pokud ho máš nastavený) a přepne na něj. Ručně ho vybereš jako **Rodina** v Herdru v Settings > Look, nebo přes Ctrl+Shift+L. Pro aktualizaci spusť skript znovu.

## Jazyk a hlasy

V Settings > Look má vzhled dvě volby: **Jazyk / Language** (čeština nebo angličtina) a **Hlasy / Voices**, kterou hlášky z dabingu úplně vypneš. Hlasy jsou v obou jazycích české.

## Písma

Vzhled si nese vlastní písma, takže vypadá všude stejně: Linux Libertine, C059, Nimbus Mono PS a IBM Plex Mono. Jejich licence jsou v [mods/mafia/fonts](mods/mafia/fonts).

## Grafika a hlasy

Logo, portréty, pozadí, mapa a hlášky z českého dabingu jsou ze hry *Mafia: The City of Lost Heaven* (2002) a patří 2K. Mafia je ochranná známka 2K. Je to nevýdělečný fanouškovský vzhled pro vlastní potřebu, ne oficiální, a s 2K nemá nic společného. Licence MIT se na ně nevztahuje. Pokud jsi držitel práv a vadí ti to, napiš mi a odstraním je.
