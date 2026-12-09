import { div, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { run, theme, window, agents } from "herdr";
import { DISPLAY, TYPEWRITER, SHADE_DEEP, DON, crewFor, iconButton, portrait, text } from "./kit.js";

export default class Masthead {
  init(_props, cx) {
    this.day = new Date().getDate();
    cx.timer.every(60000, (cx) => {
      const now = new Date().getDate();
      if (now !== this.day) { this.day = now; cx.notify(); }
    });
  }

  render() {
    const t = theme();
    const T = text();
    const d = new Date();
    const w = window();
    const lights = w?.platform === "macos" && w.titlebar === "none" && !w.fullscreen;
    const waiting = agents().filter(a => a.status === "blocked");
    const who = waiting.map(a => crewFor(a.address)?.name ?? T.oneOfTheBoys);
    let word = T.nobodyWaits;
    if (who.length === 1) word = T.oneWaits(who[0]);
    if (who.length > 1) word = T.manyWait(who.slice(0, -1).join(", "), who[who.length - 1]);
    const win = name => `mods/tabs/win-${name}.svg`;

    return v_flex().id("masthead").size_full().bg(SHADE_DEEP)
      .child(h_flex().flex_1().min_h(0).pl(lights ? 84 : 14).pr(10).gap(14).items_center()
        .child(image("mods/mafia/img/logo.png").h(44).w(150).flex_none())
        .child(v_flex().flex_none()
          .child(div().font_family(DISPLAY).text_size(20).text_color(t.foreground).child(T.bar))
          .child(div().font_family(TYPEWRITER).text_size(12).text_color(t.dim).child(`Lost Heaven, ${T.date(d.getDate(), T.months[d.getMonth()])}`)))
        .child(div().flex_1())
        .child(h_flex().flex_none().gap(10).items_center().mr(6)
          .child(v_flex().items_end()
            .child(div().font_family(DISPLAY).text_size(14).text_color(t.foreground).child(DON.name))
            .child(div().font_family(TYPEWRITER).text_size(11.5).text_color(who.length ? t.blocked : t.dim)
              .when(who.length > 0, el => el.loop("opacity", { from: 0.5, to: 1, period: 1400 })).child(word)))
          .child(portrait(t, DON, 40, who.length > 0)))
        .child(div().w(1).h(30).bg(t.border).flex_none())
        .child(iconButton(t, "mh-sidebar", "mods/workspace-chrome/sidebar.svg", T.sidebar, () => run("layout.toggle", { id: "sidebar" })))
        .child(iconButton(t, "mh-search", "mods/workspace-chrome/search.svg", T.palette, () => run("app.palette")))
        .child(iconButton(t, "mh-new", "mods/workspace-chrome/plus.svg", T.newSpace, () => run("space.new")))
        .child(iconButton(t, "mh-settings", "mods/workspace-chrome/settings.svg", T.settings, () => run("app.settings")))
        .when(Boolean(w?.buttons), el => el
          .child(div().w(1).h(30).bg(t.border).flex_none())
          .child(iconButton(t, "mh-min", win("min"), T.minimize, () => run("window.minimize")))
          .child(iconButton(t, "mh-max", win(w.maximized ? "restore" : "max"), w.maximized ? T.restore : T.maximize, () => run("window.maximize")))
          .child(iconButton(t, "mh-close", win("close"), T.closeWindow, () => run("window.close")))))
      .child(div().h(1).flex_none().bg(t.border));
  }
}
