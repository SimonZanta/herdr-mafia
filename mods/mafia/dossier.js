import { div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, theme } from "herdr";
import { TYPEWRITER, SHADE_DEEP, crewFor, folder, portrait, programIcon, statusMark, text } from "./kit.js";

// A pane's header: which of the boys has it, where, and how it's going.
export default class Dossier {
  init() { this.hovered = false; }

  button(t, id, icon, label, command, args) {
    return div().id(id).p(3).rounded(2).text_color(t.dim).tooltip(label)
      .hover(s => s.bg(t.hover).text_color(t.accent))
      .on_click((_e, cx) => { cx.stop_propagation(); run(command, args); })
      .child(svg(`mods/pane/${icon}.svg`).size(13));
  }

  render() {
    const pane = props()?.pane;
    const p = panes().find(p => p.pane === pane);
    if (!p) return div();
    const t = theme();
    const T = text();
    const man = p.status && p.terminal ? crewFor(p.terminal) : null;
    // A program that sets no title leaves the terminal's address ("t16"): that isn't a name.
    const title = p.title && p.title !== p.terminal && !/^t\d+$/.test(p.title) ? p.title : null;
    const name = p.name || ((p.program?.agent || p.program?.shell) && p.program.name) || title || p.program?.name || "terminal";
    const where = p.branch ? `${folder(p.cwd)} · ${p.branch}` : folder(p.cwd);
    return h_flex().id(`dossier-${pane}`).size_full().px(10).gap(8).items_center().bg(SHADE_DEEP)
      .border_b_1().border_color(p.focused ? t.accent : t.border)
      .on_hover((hovered, cx) => { this.hovered = hovered; cx.notify(); })
      .on_click(() => run("pane.focus", { pane }))
      .when(Boolean(man), el => el.child(portrait(t, man, 22, p.focused)))
      .child(div().flex_none().font_family(TYPEWRITER).text_size(12).font_bold().text_color(p.focused ? t.accent : t.dim)
        .child(man ? man.name.toUpperCase() : p.program?.shell ? T.garage : T.file))
      .child(programIcon(p.program, 13, p.focused ? t.foreground : t.dim) ?? div())
      .child(div().flex_none().max_w(260).truncate().text_size(13).text_color(p.focused ? t.foreground : t.muted).child(name))
      .child(div().flex_1().min_w(0).truncate().font_family(TYPEWRITER).text_size(11.5).text_color(t.dim).child(where))
      .when(Boolean(p.status && p.status !== "blocked" && p.status !== "idle"), el => el
        .child(div().flex_none().font_family(TYPEWRITER).text_size(11.5).text_color(t[p.status]).child(T.words[p.status])))
      .child(statusMark(t, p.status) ?? div())
      .when(this.hovered, el => el
        .child(this.button(t, `ds-r-${pane}`, "split-right", T.splitRight, "pane.split", { direction: "right", pane }))
        .child(this.button(t, `ds-d-${pane}`, "split-down", T.splitDown, "pane.split", { direction: "down", pane }))
        .child(this.button(t, `ds-z-${pane}`, p.zoomed ? "unzoom" : "zoom", p.zoomed ? T.unzoom : T.zoom, "pane.zoom", { pane }))
        .child(this.button(t, `ds-x-${pane}`, "close", T.closePane, "pane.close", { pane })));
  }
}
