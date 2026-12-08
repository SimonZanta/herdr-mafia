import { div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { spaces, run, theme, openOverlay } from "herdr";
import { TYPEWRITER, SHADE, heading, iconButton, statusMark, plural } from "./kit.js";

// Spaces as the city's territories: the shown one is marked with a brass bar.
export default class Territories {
  render() {
    const t = theme();
    const list = spaces();
    const add = iconButton(t, "terr-new", "mods/workspace-chrome/plus.svg", "Nové území (prostor)", () => run("space.new"), 22);

    const row = (s) => {
      const jobs = s.tabs.length;
      const detail = [s.machine, s.branch, `${jobs} ${plural(jobs, "kapitola", "kapitoly", "kapitol")}`].filter(Boolean).join(" · ");
      return h_flex().id(`terr-${s.id}`).flex_none().h(44).pr(10).gap(9).items_center().cursor_pointer()
        .when(s.active, el => el.bg(t.selected + "cc"))
        .hover(st => st.bg(s.active ? t.selected + "cc" : t.hover + "aa"))
        .on_click(() => run("space.select", { id: s.id }))
        .on_mouse_down("right", (_e, cx) => {
          cx.stop_propagation();
          openOverlay({ mod: "menu", kind: "popup", width: 220, props: { tab: "space", target: { id: s.id } } });
        })
        .child(div().w(3).h_full().flex_none().when(s.active, el => el.bg(t.accent)))
        .child(v_flex().flex_1().min_w(0)
          .child(div().truncate().text_size(14).when(s.active, el => el.font_bold()).text_color(s.active ? t.foreground : t.muted).child(s.name))
          .child(div().truncate().font_family(TYPEWRITER).text_size(11.5).text_color(t.dim).child(detail)))
        .child(statusMark(t, s.status, false) ?? div());
    };

    return v_flex().id("territories").size_full().bg(SHADE)
      .child(heading(t, "ÚZEMÍ", add))
      .child(v_flex().id("terr-list").flex_1().min_h(0).overflow_y_scrollbar().children(list.map(row)));
  }
}
