import { div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { home, shared, setShared } from "herdr";

export const DISPLAY = "Linux Libertine Display O";
export const TYPEWRITER = "Nimbus Mono PS";

// Translucent darks: the grainy backdrop shows through every bar.
export const SHADE = "#0a0705b0";
export const SHADE_DEEP = "#060403d8";

export const WORDS = { working: "Na akci", blocked: "Chce mluvit", done: "Hotovo, šéfe", idle: "Má volno" };

export const URGENCY = { blocked: 0, done: 1, working: 2, idle: 3 };

// Czech plural: 1 kapitola, 2–4 kapitoly, 5+ kapitol.
export function plural(n, one, few, many) {
  return n === 1 ? one : n >= 2 && n <= 4 ? few : many;
}

// The family. Portraits are read from mods/mafia/img/portraits/<key>.png.
export const DON = { key: "salieri", name: "Don Salieri", role: "šéf" };
export const CREW = [
  { key: "tommy", name: "Tommy", role: "bývalý taxikář" },
  { key: "paulie", name: "Paulie", role: "Tommyho parťák" },
  { key: "sam", name: "Sam", role: "donova pravá ruka" },
  { key: "ralph", name: "Ralph", role: "mechanik" },
  { key: "vincenzo", name: "Vincenzo", role: "zbrojíř" },
  { key: "frank", name: "Frank", role: "consigliere" },
  { key: "luigi", name: "Luigi", role: "barman" },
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
        .loop("opacity", { from: 0.45, to: 1, period: 1200 }).child("CHCE MLUVIT")
    : div().size(7).flex_none().rounded(4).bg(t.blocked).loop("opacity", { from: 0.35, to: 1, period: 1200 });
  if (status === "done") return div().size(7).flex_none().rounded(4).bg(t.done);
  return null;
}
