import { div, svg } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { spaces, panes, run, theme, openOverlay, layout, shared } from "herdr";
import { TYPEWRITER, SHADE_DEEP, iconButton, programIcon, statusMark, crewFor, portrait, text } from "./kit.js";

function findNode(node, id) {
  if (!node || typeof node !== "object") return null;
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

// The shown space's tabs as chapters, like the game's mission cards.
export default class Jobs {
  render() {
    const t = theme();
    const T = text();
    const space = spaces().find(s => s.active);
    const tabs = space?.tabs ?? [];
    const allPanes = panes();
    const root = layout();
    const panel = findNode(root, "panel");
    const body = findNode(root, "panel-body");
    const open = panel && !panel.hidden ? body?.active : null;
    const strip = findNode(root, "map");
    const enabled = shared("workspace.panels") ?? ["files", "changes"];
    const stop = (_e, cx) => cx.stop_propagation();

    const chapter = (c) => {
      const lead = allPanes.find(p => p.tab === c.id && p.program?.agent) ?? allPanes.find(p => p.tab === c.id);
      const name = c.named ? c.name : lead?.program?.name ?? "Terminal";
      const man = lead?.status && lead.terminal ? crewFor(lead.terminal) : null;
      const ink = c.active ? t.foreground : t.muted;
      return h_flex().id(`job-${c.id}`).h(38).self_end().flex_none().px(12).gap(8).items_center()
        .border_b_2().border_color(c.active ? t.accent : "#00000000")
        .when(c.active, el => el.bg(t.selected + "b0"))
        .when(!c.active, el => el.hover(st => st.bg(t.hover + "aa")))
        .on_mouse_down("left", (e, cx) => { cx.stop_propagation(); if (e.click_count === 2) run("tab.rename", { id: c.id }); })
        .on_click(() => run("tab.select", { id: c.id }))
        .on_mouse_down("right", (_e, cx) => {
          cx.stop_propagation();
          openOverlay({ mod: "menu", kind: "popup", width: 200, props: { tab: "tab", target: { id: c.id, space: space.id } } });
        })
        .child(man ? portrait(t, man, 26, c.active) : programIcon(lead?.program, 14, ink) ?? div())
        .child(v_flex()
          .child(div().font_family(TYPEWRITER).text_size(10.5).text_color(c.active ? t.accent : t.dim)
            .child(man ? man.name.toUpperCase() : `${T.chapter.toUpperCase()} ${c.index}`))
          .child(div().max_w(180).truncate().text_size(13).text_color(ink).when(c.active, el => el.font_bold()).child(name)))
        .child(statusMark(t, c.status, false) ?? div())
        .when(c.active, el => el.child(div().id(`job-close-${c.id}`).flex_none().text_color(t.dim).hover(st => st.text_color(t.blocked))
          .tooltip(T.closeChapter).on_mouse_down("left", stop)
          .on_click((_e, cx) => { cx.stop_propagation(); run("tab.close", { id: c.id }); })
          .child(svg("mods/pane/close.svg").size(12))));
    };

    const panelButton = (id, label, icon) => h_flex().id(`job-panel-${id}`).h(26).px(8).gap(6).flex_none().items_center()
      .font_family(TYPEWRITER).text_size(12).text_color(open === id ? t.accent : t.muted).when(open === id, el => el.bg(t.selected + "cc"))
      .hover(st => st.bg(t.hover + "aa")).on_mouse_down("left", stop)
      .on_click((_e, cx) => {
        cx.stop_propagation();
        if (open === id) run("layout.hide", { id: "panel" });
        else { run("layout.select", { stack: "panel-body", child: id }); run("layout.show", { id: "panel" }); }
      })
      .child(svg(icon).size(14)).child(label);

    return h_flex().id("jobs").size_full().min_w(0).bg(SHADE_DEEP).items_end().gap(2)
      .child(h_flex().id("jobs-scroll").h_full().min_w(0).flex_initial().items_end().gap(2).overflow_x_scroll().children(tabs.map(chapter)))
      .child(h_flex().h(38).flex_none().items_center().pl(4)
        .child(iconButton(t, "job-new", "mods/workspace-chrome/plus.svg", T.newChapter,
          () => openOverlay({ mod: "new-menu", kind: "popup", width: 250, height: 512 }))))
      .child(div().flex_1())
      .child(h_flex().h(38).flex_none().items_center().gap(4).pr(4)
        .when(enabled.includes("files"), el => el.child(panelButton("files", T.files, "mods/files/file.svg")))
        .when(enabled.includes("changes"), el => el.child(panelButton("changes", T.changes, "mods/changes/changes.svg")))
        .child(h_flex().id("job-map").h(26).px(8).gap(6).flex_none().items_center()
          .font_family(TYPEWRITER).text_size(12).text_color(strip && !strip.hidden ? t.accent : t.muted)
          .when(strip && !strip.hidden, el => el.bg(t.selected + "cc"))
          .hover(st => st.bg(t.hover + "aa")).on_mouse_down("left", stop)
          .on_click((_e, cx) => { cx.stop_propagation(); run(strip && !strip.hidden ? "layout.hide" : "layout.show", { id: "map" }); })
          .child(svg("mods/workspace-chrome/pin.svg").size(14)).child(T.map)));
  }
}
