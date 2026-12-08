import { div, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { run, theme, window, agents } from "herdr";
import { DISPLAY, TYPEWRITER, SHADE_DEEP, DON, crewFor, iconButton, portrait } from "./kit.js";

const MONTHS = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];

// Today, in Lost Heaven's year.
function dateline() {
  const d = new Date();
  return `${d.getDate()}. ${MONTHS[d.getMonth()]} 1930`;
}

export default class Masthead {
  init(_props, cx) {
    this.date = dateline();
    cx.timer.every(60000, (cx) => {
      const now = dateline();
      if (now !== this.date) { this.date = now; cx.notify(); }
    });
  }

  render() {
    const t = theme();
    const w = window();
    const lights = w?.platform === "macos" && w.titlebar === "none" && !w.fullscreen;
    const waiting = agents().filter(a => a.status === "blocked");
    const who = waiting.map(a => crewFor(a.address)?.name ?? "Jeden z chlapců");
    const word = who.length === 0 ? "Nikdo na vás nečeká, done Salieri."
      : who.length === 1 ? `${who[0]} s vámi chce mluvit, done.`
      : `${who.slice(0, -1).join(", ")} a ${who[who.length - 1]} s vámi chtějí mluvit.`;
    const win = name => `mods/tabs/win-${name}.svg`;

    return v_flex().id("masthead").size_full().bg(SHADE_DEEP)
      .child(h_flex().flex_1().min_h(0).pl(lights ? 84 : 14).pr(10).gap(14).items_center()
        .child(image("mods/mafia/img/logo.png").h(44).w(150).flex_none())
        .child(v_flex().flex_none()
          .child(div().font_family(DISPLAY).text_size(20).text_color(t.foreground).child("Salieriho bar"))
          .child(div().font_family(TYPEWRITER).text_size(12).text_color(t.dim).child(`Lost Heaven, ${this.date}`)))
        .child(div().flex_1())
        .child(h_flex().flex_none().gap(10).items_center().mr(6)
          .child(v_flex().items_end()
            .child(div().font_family(DISPLAY).text_size(14).text_color(t.foreground).child(DON.name))
            .child(div().font_family(TYPEWRITER).text_size(11.5).text_color(who.length ? t.blocked : t.dim)
              .when(who.length > 0, el => el.loop("opacity", { from: 0.5, to: 1, period: 1400 })).child(word)))
          .child(portrait(t, DON, 40, who.length > 0)))
        .child(div().w(1).h(30).bg(t.border).flex_none())
        .child(iconButton(t, "mh-sidebar", "mods/workspace-chrome/sidebar.svg", "Boční panel", () => run("layout.toggle", { id: "sidebar" })))
        .child(iconButton(t, "mh-search", "mods/workspace-chrome/search.svg", "Zeptej se Franka (hledat nebo spustit)", () => run("app.palette")))
        .child(iconButton(t, "mh-new", "mods/workspace-chrome/plus.svg", "Nové území (prostor)", () => run("space.new")))
        .child(iconButton(t, "mh-settings", "mods/workspace-chrome/settings.svg", "Vincenzova zbrojnice (nastavení)", () => run("app.settings")))
        .when(Boolean(w?.buttons), el => el
          .child(div().w(1).h(30).bg(t.border).flex_none())
          .child(iconButton(t, "mh-min", win("min"), "Minimalizovat", () => run("window.minimize")))
          .child(iconButton(t, "mh-max", win(w.maximized ? "restore" : "max"), w.maximized ? "Obnovit" : "Maximalizovat", () => run("window.maximize")))
          .child(iconButton(t, "mh-close", win("close"), "Zavřít okno", () => run("window.close")))))
      .child(div().h(1).flex_none().bg(t.border));
  }
}
