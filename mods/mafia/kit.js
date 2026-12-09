import { div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { home, shared, setShared, layoutOptions } from "herdr";

export const DISPLAY = "Linux Libertine Display O";
export const TYPEWRITER = "Nimbus Mono PS";

// Translucent darks: the grainy backdrop shows through every bar.
export const SHADE = "#0a0705b0";
export const SHADE_DEEP = "#060403d8";


export const URGENCY = { blocked: 0, done: 1, working: 2, idle: 3 };

// Every word the layout shows, in the language picked in Settings > Look.
const TEXT = {
  cs: {
    words: { working: "Na akci", blocked: "Chce mluvit", done: "Vyřízeno", idle: "Má volno" },
    roles: { tommy: "bývalý taxikář", paulie: "Tommyho parťák", sam: "donova pravá ruka", ralph: "mechanik", vincenzo: "zbrojíř", frank: "consigliere", luigi: "barman" },
    months: ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"],
    date: (day, month) => `${day}. ${month} 1930`,
    bar: "Salieriho bar",
    oneOfTheBoys: "Jeden z chlapců",
    associate: "Společník",
    nobodyWaits: "Nikdo na vás nečeká, done Salieri.",
    oneWaits: who => `${who} s vámi chce mluvit, done.`,
    manyWait: (first, last) => `${first} a ${last} s vámi chtějí mluvit.`,
    sidebar: "Boční panel",
    palette: "Zeptej se Franka (hledat nebo spustit)",
    newSpace: "Nové území (prostor)",
    settings: "Vincenzova zbrojnice (nastavení)",
    minimize: "Minimalizovat",
    maximize: "Maximalizovat",
    restore: "Obnovit",
    closeWindow: "Zavřít okno",
    family: "RODINA",
    emptyBar: "Bar je prázdný. Ralph čeká v garáži na práci.",
    chapter: "kapitola",
    // Czech plural: 1 kapitola, 2–4 kapitoly, 5+ kapitol.
    chapters: n => `${n} ${n === 1 ? "kapitola" : n >= 2 && n <= 4 ? "kapitoly" : "kapitol"}`,
    garage: "GARÁŽ",
    file: "SPIS",
    splitRight: "Rozdělit doprava",
    splitDown: "Rozdělit dolů",
    zoom: "Zvětšit",
    unzoom: "Zmenšit",
    closePane: "Zavřít panel",
    closeChapter: "Zavřít kapitolu",
    newChapter: "Ralphova garáž: nová kapitola (karta)",
    files: "Soubory",
    changes: "Změny",
    map: "Mapa",
    territories: "ÚZEMÍ",
    quote: (who, line) => `${who}: „${line}“`,
    needsTalk: "Done Salieri, potřebuju s váma mluvit.",
    isDone: "Je to vyřízený, done Salieri.",
    tally: (working, done, all) => `${working} na akci · ${done} hotovo · ${all} v rodině`,
    inTown: n => `${n} ve městě`,
    emptyTown: "Ve městě nikdo není.",
  },
  en: {
    words: { working: "On a job", blocked: "Wants a word", done: "Taken care of", idle: "Off duty" },
    roles: { tommy: "ex-cabbie", paulie: "Tommy's partner", sam: "the Don's right hand", ralph: "mechanic", vincenzo: "gunsmith", frank: "consigliere", luigi: "bartender" },
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    date: (day, month) => `${month} ${day}, 1930`,
    bar: "Salieri's Bar",
    oneOfTheBoys: "One of the boys",
    associate: "Associate",
    nobodyWaits: "Nobody's waiting on you, Don Salieri.",
    oneWaits: who => `${who} wants a word with you, Don.`,
    manyWait: (first, last) => `${first} and ${last} want a word with you.`,
    sidebar: "Sidebar",
    palette: "Ask Frank (search or run)",
    newSpace: "New territory (space)",
    settings: "Vincenzo's armory (settings)",
    minimize: "Minimize",
    maximize: "Maximize",
    restore: "Restore",
    closeWindow: "Close window",
    family: "THE FAMILY",
    emptyBar: "The bar is empty. Ralph is waiting in the garage for work.",
    chapter: "chapter",
    chapters: n => `${n} ${n === 1 ? "chapter" : "chapters"}`,
    garage: "GARAGE",
    file: "DOSSIER",
    splitRight: "Split right",
    splitDown: "Split down",
    zoom: "Zoom in",
    unzoom: "Zoom out",
    closePane: "Close pane",
    closeChapter: "Close chapter",
    newChapter: "Ralph's garage: new chapter (tab)",
    files: "Files",
    changes: "Changes",
    map: "Map",
    territories: "TERRITORIES",
    quote: (who, line) => `${who}: “${line}”`,
    needsTalk: "Don Salieri, I need to talk to you.",
    isDone: "It's taken care of, Don Salieri.",
    tally: (working, done, all) => `${working} on a job · ${done} done · ${all} in the family`,
    inTown: n => `${n} in town`,
    emptyTown: "Nobody's in town.",
  },
};

export function text() {
  return TEXT[layoutOptions().language] ?? TEXT.cs;
}

// The family. Portraits are read from mods/mafia/img/portraits/<key>.png.
export const DON = { key: "salieri", name: "Don Salieri" };
export const CREW = [
  { key: "tommy", name: "Tommy" },
  { key: "paulie", name: "Paulie" },
  { key: "sam", name: "Sam" },
  { key: "ralph", name: "Ralph" },
  { key: "vincenzo", name: "Vincenzo" },
  { key: "frank", name: "Frank" },
  { key: "luigi", name: "Luigi" },
];

// Each agent keeps the same man for as long as it runs: a new agent gets the first free one.
export function crewFor(address) {
  const map = shared("mafia.crew") ?? {};
  return CREW.find(c => c.key === map[address]) ?? null;
}

export function assignCrew(addresses) {
  const old = shared("mafia.crew") ?? {};
  const map = {};
  for (const a of addresses) if (old[a]) map[a] = old[a];
  for (const a of addresses) {
    if (map[a]) continue;
    const taken = new Set(Object.values(map));
    const free = CREW.find(c => !taken.has(c.key));
    if (free) map[a] = free.key;
  }
  const same = Object.keys(map).length === Object.keys(old).length && Object.keys(map).every(k => old[k] === map[k]);
  if (!same) setShared("mafia.crew", map);
  return map;
}

// A portrait in a brass frame; the initial shows until the picture is there.
export function portrait(t, who, size, lit = false) {
  return div().relative().size(size).flex_none().overflow_hidden().rounded(2)
    .border_1().border_color(lit ? t.accent : t.border).bg(t.surface)
    .child(div().absolute().size_full().flex().items_center().justify_center()
      .font_family(DISPLAY).text_size(size * 0.5).text_color(t.dim).child(who ? who.name.slice(0, 1) : "?"))
    .when(Boolean(who), el => el.child(image(`mods/mafia/img/portraits/${who.key}.png`).absolute().size_full()));
}

export function folder(cwd) {
  if (!cwd) return "";
  const h = home();
  return cwd === h ? "~" : cwd.startsWith(h + "/") ? "~" + cwd.slice(h.length) : cwd;
}

export function programIcon(p, size, color) {
  if (!p?.icon) return null;
  return p.tint ? svg(p.icon).size(size).flex_none().text_color(color) : image(p.icon).size(size).flex_none();
}

// Section heading: typewriter caps under a thin rule, like the game's menus.
export function heading(t, title, extra) {
  return h_flex().h(34).flex_none().px(12).gap(8).items_center().bg(SHADE_DEEP)
    .border_b_1().border_color(t.border)
    .child(div().flex_1().font_family(TYPEWRITER).text_size(13).font_bold().text_color(t.accent).child(title))
    .when(Boolean(extra), el => el.child(extra));
}

export function iconButton(t, id, icon, label, action, size = 26) {
  return div().id(id).size(size).flex_none().flex().items_center().justify_center().rounded(2)
    .text_color(t.muted).hover(s => s.bg(t.hover).text_color(t.accent))
    .tooltip(label).accessibility_label(label)
    .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
    .on_click((_e, cx) => { cx.stop_propagation(); action(); })
    .child(svg(icon).size(15));
}

// A status: a spinner, a pulsing red stamp, or a dot.
export function statusMark(t, status, words = true) {
  if (status === "working") return svg("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(t.working).spin(900);
  if (status === "blocked") return words
    ? div().flex_none().px(5).h(17).flex().items_center().border_1().border_color(t.blocked)
        .font_family(TYPEWRITER).text_size(11).font_bold().text_color(t.blocked)
        .loop("opacity", { from: 0.45, to: 1, period: 1200 }).child(text().words.blocked.toUpperCase())
    : div().size(7).flex_none().rounded(4).bg(t.blocked).loop("opacity", { from: 0.35, to: 1, period: 1200 });
  if (status === "done") return div().size(7).flex_none().rounded(4).bg(t.done);
  return null;
}
