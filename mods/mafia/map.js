import { div, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { agents, theme, run, layout } from "herdr";
import { TYPEWRITER, SHADE_DEEP, crewFor, portrait, heading, text } from "./kit.js";
import { GRID, ROADS } from "./roads.js";

const ROAD = new Set(ROADS.map(([x, y]) => x * 1000 + y));
const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const WAITING = ["working", "blocked", "done", "idle"];
const TICK = 3000;
const ORANGE = "#d9822b";

function findNode(node, id) {
  if (!node || typeof node !== "object") return null;
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

// Lost Heaven with the boys who wait for the Don, driving slowly around its roads.
export default class LostHeaven {
  init(_props, cx) {
    this.cars = {};
    this.drive();
    cx.timer.every(TICK, cx => { if (this.drive()) cx.notify(); });
  }

  // Each car takes one road cell a tick, mostly straight on, never back unless the road ends.
  drive() {
    const waiting = agents().filter(a => WAITING.includes(a.status));
    const next = {};
    for (const a of waiting) {
      const car = this.cars[a.address];
      if (car && a.status === "idle") {
        next[a.address] = car;
        continue;
      }
      if (!car) {
        const [x, y] = ROADS[Math.floor(Math.random() * ROADS.length)];
        next[a.address] = { x, y, dx: 0, dy: 0 };
        continue;
      }
      const ways = STEPS.filter(([dx, dy]) => ROAD.has((car.x + dx) * 1000 + car.y + dy) && !(dx === -car.dx && dy === -car.dy));
      const ahead = ways.find(([dx, dy]) => dx === car.dx && dy === car.dy);
      let step = [-car.dx, -car.dy];
      if (ahead && Math.random() < 0.85) step = ahead;
      else if (ways.length) step = ways[Math.floor(Math.random() * ways.length)];
      next[a.address] = { x: car.x + step[0], y: car.y + step[1], dx: step[0], dy: step[1] };
    }
    const changed = waiting.length > 0 || Object.keys(this.cars).length > 0;
    this.cars = next;
    return changed;
  }

  render() {
    const t = theme();
    const T = text();
    const strip = findNode(layout(), "map");
    const h = (strip?.size?.px ?? 300) - 35;
    const w = Math.round(h * GRID.w / GRID.h);
    const cell = w / GRID.w;
    const waiting = agents().filter(a => WAITING.includes(a.status));
    const glide = { duration: TICK, easing: "linear" };
    const ink = { working: t.working, blocked: t.blocked, done: t.done, idle: ORANGE };
    const mark = { blocked: "!", idle: "?" };

    const car = (a) => {
      const at = this.cars[a.address];
      if (!at) return null;
      const man = crewFor(a.address);
      return div().id(`car-${a.address}`).absolute().size(26).p(1).rounded(3).bg(ink[a.status]).cursor_pointer()
        .left(at.x * cell + cell / 2 - 13).top(at.y * cell + cell / 2 - 13)
        .transition("left", glide).transition("top", glide)
        .when(a.status === "blocked", el => el.loop("opacity", { from: 0.55, to: 1, period: 1200 }))
        .tooltip(`${man?.name ?? T.oneOfTheBoys}: ${T.words[a.status]}`)
        .on_click(() => run("agent.focus", { terminal: a.address }))
        .child(portrait(t, man, 24, true))
        .when(Boolean(mark[a.status]), el => el.child(div().absolute().top(-7).right(-7).size(15).rounded(8)
          .bg(ink[a.status]).border_1().border_color(t.canvas).flex().items_center().justify_center()
          .text_size(11).font_bold().text_color(t.canvas).child(mark[a.status])));
    };

    const row = (a) => {
      const man = crewFor(a.address);
      return h_flex().id(`wait-${a.address}`).flex_none().h(44).px(10).gap(10).items_center().cursor_pointer()
        .hover(st => st.bg(t.hover + "aa"))
        .on_click(() => run("agent.focus", { terminal: a.address }))
        .child(portrait(t, man, 30, a.status === "blocked"))
        .child(v_flex().flex_1().min_w(0)
          .child(div().text_size(13).font_bold().text_color(t.foreground).child(man?.name ?? T.oneOfTheBoys))
          .child(div().truncate().text_size(11.5).text_color(t.dim).child(`${a.space_name} · ${T.chapter} ${a.tab_index}`)))
        .child(div().flex_none().font_family(TYPEWRITER).text_size(11).font_bold()
          .text_color(ink[a.status]).child(T.words[a.status].toUpperCase()));
    };

    return v_flex().id("lost-heaven").size_full().min_h(0).bg(SHADE_DEEP)
      .child(heading(t, "LOST HEAVEN", div().font_family(TYPEWRITER).text_size(11).text_color(t.dim)
        .child(T.inTown(waiting.length))))
      .child(h_flex().flex_1().min_h(0).items_start()
        .child(div().relative().flex_none().w(w).h(h).overflow_hidden().border_r_1().border_color(t.border)
          .child(image("mods/mafia/img/mapa.jpg").absolute().size_full())
          .children(waiting.map(car).filter(Boolean)))
        .child(v_flex().id("waiting").flex_1().min_w(0).h_full().overflow_y_scroll()
          .children(waiting.map(row))
          .when(waiting.length === 0, el => el.child(div().p(14).text_size(12.5).text_color(t.dim)
            .child(T.emptyTown)))));
  }
}
