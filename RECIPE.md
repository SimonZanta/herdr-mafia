# Rodina

Herdr jako Salieriho bar v Lost Heaven roku 1930, ze hry *Mafia: The City of Lost Heaven* (2002). Rozhraní je česky nebo anglicky, podle volby vzhledu. Prostory jsou území, karty kapitoly a každý agent dostane jednoho z chlapců z rodiny: jeho portrét, jméno a hlas z českého dabingu. Nahoře je novinová hlavička s donem Salierim, dole mapa Lost Heaven, po jejíchž silnicích agenti pomalu jezdí, a úplně dole řádek s hláškami ze hry a hodinami.

![Rodina](preview.png)

## Co vidíš

Shora dolů:

- **Hlavička** (66 px, tahá se za ni okno), pozadí `#060403d8` a pod ní 1px linka `border`:
  - vlevo logo Mafia (`img/logo.png`, 150×44);
  - vedle „Salieriho bar“ (Linux Libertine Display O, 20 px) a pod tím „Lost Heaven, 9. prosince 1930“ (Nimbus Mono PS, 12 px, `dim`): dnešní den a měsíc česky, rok vždy 1930;
  - vpravo „Don Salieri“ (14 px) nad větou, kdo s ním chce mluvit, a donův portrét 40 px;
  - čtyři tlačítka po 26 px: boční panel, „Zeptej se Franka“ (paleta), „Nové území“, „Vincenzova zbrojnice“ (nastavení);
  - na systémech s vlastními tlačítky okna ještě minimalizovat, maximalizovat a zavřít.
- **Tělo**, řádek:
  - **Boční panel** (264 px, 44–480, dělič 1 px s barvou `accent` při najetí), sloupec se dvěma stejně vysokými bloky (min. 90 px):
    - **ÚZEMÍ:** prostory po řádcích 44 px. Vlevo 3px zlatý pruh u zobrazeného. Jméno 14 px, pod ním psacím strojem „stroj · větev · 3 kapitoly“. Vpravo stavová tečka.
    - **RODINA** s počtem agentů: agenti po řádcích 56 px. Portrét 40 px, jméno tučně a role psacím strojem („bývalý taxikář“), „program: název úlohy“ a stav slovy. Prázdný seznam: „Bar je prázdný. Ralph čeká v garáži na práci.“
  - **Práce**, sloupec (odsazení 8 px):
    - **Kapitoly** (40 px, tahá se za ně okno): karty zobrazeného prostoru. Karta s agentem má jeho portrét 26 px a jméno verzálkami (TOMMY), jinak ikonu programu a „KAPITOLA n“. Pod tím název karty 13 px, max. 180 px. Aktivní karta má podklad `selected` a 2px zlatou spodní linku. Vpravo `+` (Ralphova garáž), „Soubory“, „Změny“ a „Mapa“.
    - **Arch** (rámeček 1px `#4a3624`): aktivní karta s panely. Panely mají podklad `#0d0907c8`, mezeru 3 px, rámeček `#3a2a1c`, zaostřený `accent`, závoj 0.25. Hlavička panelu (30 px) je „spis“: portrét 22 px, jméno verzálkami (nebo GARÁŽ u shellu, SPIS jinak), program, složka a větev, stav. Při najetí tlačítka rozdělit doprava/dolů, zvětšit a zavřít. Vpravo skrytý panel 368 px (280–900) se Soubory a Změnami, podklad `#0d0907e6`.
    - **Mapa** (320 px, 180–700, dělič nad ní, rámeček `#4a3624`): nadpis „LOST HEAVEN“ s „n ve městě“. Vlevo mapa v sépii (`img/mapa.jpg`, poměr 200:86) přes celou výšku, vpravo seznam agentů: portrét 30 px, jméno, „prostor · kapitola n“ a stav verzálkami v barvě stavu. Prázdná: „Ve městě nikdo není.“
- **Ticker** (28 px), psací stroj 12.5 px: portrét 20 px, hláška, počty „2 na akci · 1 hotovo · 4 v rodině“ a hodiny HH:MM zlatě.

Pozadí celého okna je fotka baru (`img/bar.jpg`, cover). Všechny pruhy jsou průsvitné (`#0a0705b0`, hlubší `#060403d8`), takže bar prosvítá. Terminály mají průhlednost 0, IBM Plex Mono 14 px, odsazení 6×14. Písmo rozhraní je C059, nadpisy Linux Libertine Display O, popisky Nimbus Mono PS. Nadpis sekce je 34 px, psací stroj 13 px tučně zlatě pod tenkou linkou, jako menu ve hře.

Téma `mafia`: plátno `#0b0806`, povrch `#1d1610`, okraj `#4a3624`, text `#e9ddc2`, `muted` `#bcaa88`, `dim` `#83704f`, zlatá `accent` a `working` `#d4a94e`, `blocked` `#c8382c`, `done` `#86a05e`, výběr `#3b2a1c`.

## Jak se chová

- **Chlapci:** rodina je Tommy, Paulie, Sam, Ralph, Vincenzo, Frank a Luigi; šéf je Don Salieri. Nový agent dostane prvního volného a drží si ho, dokud běží. Osmý a další agent je „Společník“ s iniciálou místo portrétu.
- **Stavy:**
  - `working`: „Na akci“, točící se kolečko 12 px zlatě;
  - `blocked`: „Chce mluvit“, pulzující (1.2 s) červené razítko „CHCE MLUVIT“ v hlavičce panelu, jinde pulzující červená tečka. Hlavička píše „Paulie s vámi chce mluvit, done.“ červeně a pulzuje, donův portrét dostane zlatý rámeček;
  - `done`: „Vyřízeno“, zelená tečka;
  - `idle`: „Má volno“, bez značky.
- **Pořadí v RODINĚ:** připnutí, pak kdo chce mluvit, kdo má hotovo, kdo pracuje, kdo má volno, a nejnovější první. Stejné pořadí dostane Herdr (`setAgentOrder`).
- **Volby vzhledu** (Settings > Look): **Jazyk / Language** `language` (`cs` výchozí, `en`) přepne všechny texty včetně hlášek v tickeru, bez restartu; **Hlasy / Voices** `voices` (výchozí zapnuto) vypne hlasy. Mod je čte přes `layoutOptions()`.
- **Hlasy:** když agent přejde do `blocked` nebo `done` a hlasy jsou zapnuté, ozve se náhodná z pěti hlášek jeho chlapíka, v obou jazycích česky. Herdrův vlastní zvuk je přesměrovaný na ticho, aby nehrály dva.
- **Mapa:** každý agent je auto, portrét 24 px v rámečku barvy stavu (idle oranžově `#d9822b`). Objeví se na náhodném místě silnice. Každé 3 s ujede jedno políčko, plynule (lineární přechod 3 s): v 85 % rovně, jinak náhodnou odbočkou, otočí se jen ve slepé ulici. Kdo má volno, stojí a má oranžový odznak „?“. Kdo chce mluvit, jede, pulzuje a má červený „!“. Klik na auto nebo na řádek zaostří agenta, tooltip „Tommy: Na akci“.
- **Ticker:** když někdo chce mluvit, „Paulie: „Done Salieri, potřebuju s váma mluvit.““ červeně a pulzuje; jinak když má někdo hotovo, „Tommy: „Je to vyřízený, done Salieri.““; klik zaostří toho agenta. Jinak hláška ze hry od toho, kdo ji řekl, a každé dvě minuty další z osmnácti.
- **Kliky:** území vybere prostor, pravým menu prostoru. Kapitola vybere kartu, dvojklik přejmenuje, pravým menu, křížek u aktivní zavře. Soubory/Změny otevřou panel vpravo, druhý klik ho zavře. Mapa ukáže nebo schová spodní pás. Agent v RODINĚ zaostří agenta, hlavička panelu zaostří panel.

## Z čeho je postavený

- **Vzhled `layouts/mafia.json`**: sloupec `root` (`titlebar: none`, `theme: mafia`, pozadí `bar.jpg`, `preview: layouts/mafia.svg`):
  - `masthead`;
  - řádek `body` (nemění se velikost) se sloupcem `sidebar` (`spaces`, `agents`) a sloupcem `work` (`tabs`; řádek `sheet` s blokem `main`, `content.tab: active`, a skrytým sloupcem `panel` se stackem `panel-body` z vestavěných modů `files` a `changes` s `bare: true`; blok `map`);
  - `ticker`.
- **Mod `mods/mafia`**, jeden mod v rolích přes `props.role`: `masthead`, `territories`, `crew`, `jobs`, `dossier` (hlavička panelu přes `pane.header`), `ticker`, `map`. `kit.js` drží rodinu, všechny texty v češtině i angličtině (`text()`), portrét, nadpis a stavovou značku.
- **Herdr:** `layoutOptions`, `agents`, `spaces`, `panes`, `layout`, `theme`, `window`, `home`, `shared`/`setShared` (`mafia.crew`: adresa → chlapík; čte i `workspace.panels`), `setAgentOrder`, `playSound`, `openOverlay` (`menu`, `new-menu`), `run` s `agent.focus`, `pane.focus`, `pane.split`, `pane.zoom`, `pane.close`, `space.new`, `space.select`, `tab.select`, `tab.rename`, `tab.close`, `layout.show`, `layout.hide`, `layout.select`, `layout.toggle`, `app.palette`, `app.settings`, `window.minimize`, `window.maximize`, `window.close`. Ikony z vestavěných `workspace-chrome`, `pane`, `files`, `changes` a `tabs`.
- **Silnice:** `roads.js` jsou políčka silnic na mřížce 200×86 (2 715 políček), vytažená z červených silnic na mapě. Ostrovy spojují mosty, takže je to jedna síť.
- **Umění:** `img/bar.jpg` (1920×1080), `img/logo.png`, `img/mapa.jpg` (1000×430, sépie), `img/portraits/<klíč>.png` (160×160, osm postav), `sounds/<klíč>/1–5.mp3` (hlášky z českého dabingu, 1.8–8.2 s, se 300 ms ticha na začátku a 400 ms na konci) a `sounds/ticho.mp3` (0.2 s ticha). Písma v `fonts/`: Linux Libertine, C059, Nimbus Mono PS a IBM Plex Mono s licencemi.
- **Instalace:** `install.sh` a `install.ps1` kopírují vzhled, téma a mod a v `settings.json` nastaví `sounds.done` a `sounds.blocked` na `mods/mafia/sounds/ticho.mp3`.
- Nespouští žádné programy, nesahá na síť a nečte soubory mimo svou složku.

## Na co si dát pozor

- Hlášky ze hry nemají na začátku ani na konci ticho, takže se přehrávač usekne. Každá potřebuje krátký nájezd a doznění (10 ms a 40 ms) a ticho kolem.
- Bez přesměrování Herdrova zvuku na ticho hraje při každé změně dvakrát.
- Hlasy hraje až druhé vykreslení: první jen zapamatuje stavy, aby start nespustil sedm hlášek najednou.
- Auto se při každém vykreslení nesmí přemístit, jinak přeskakuje. Pohyb dělá jen časovač každé 3 s a přechod `left`/`top` stejně dlouhý.
- Velikost mapy se bere z `size.px` uzlu `map` (výška bez 35 px nadpisu), šířka z poměru 200:86. Při tažení děliče se mapa přepočítá.
- Pravidla na češtinu: 1 kapitola, 2–4 kapitoly, 5 kapitol.
- Agenti si dávají na začátek titulku glyf stavu; RODINA ho z názvu úlohy odstraňuje.
- Program bez titulku nechá v titulku adresu terminálu („t16“); hlavička panelu to jménem nebere.
- Bez fotky baru a portrétů se rozhraní nerozpadne: portrét ukáže iniciálu.
- Rodina má sedm chlapů. Víc agentů najednou nemá vlastní tvář ani hlas.

## Hotovo, když

- `herdr-app check` projde bez chyb a `layout.switch {"name": "mafia"}` ukáže hlavičku, ÚZEMÍ, RODINU, kapitoly, arch, mapu a ticker.
- Hlavička ukazuje dnešní den s rokem 1930.
- Nový agent dostane Tommyho, druhý Paulieho, a v kartě, hlavičce panelu i v RODINĚ je jejich portrét a jméno.
- Agent, který chce mluvit, je v RODINĚ první, hlavička píše jeho jméno červeně, na mapě má červený „!“ a ozve se jeho hlas.
- Agent, který má volno, na mapě stojí s oranžovým „?“; pracující se každé 3 s posune o políčko po silnici a nikdy nesjede do vody.
- Tlačítko Mapa schová a ukáže spodní pás, Soubory a Změny otevírají a zavírají panel vpravo.
- `sh tests/test.sh` vypíše `ok`.
