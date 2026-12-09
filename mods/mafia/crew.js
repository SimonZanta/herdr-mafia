import { div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { agents, run, theme, setAgentOrder, playSound, layoutOptions } from "herdr";
import { TYPEWRITER, SHADE, CREW, heading, portrait, statusMark, assignCrew, URGENCY, text } from "./kit.js";

// Drops a leading status glyph from an agent's title.
const clean = (s) => (s ?? "").replace(/^[^\p{L}\p{N}\p{Ps}\p{Pi}]+/u, "").trim();

// Agents as the crew: whoever wants a word first, then finished jobs, then the rest.
export default class Crew {
  render() {
    const t = theme();
    const T = text();
    const all = agents();
    const map = assignCrew(all.map(a => a.address));
    // Each man answers in his own voice when he wants a word or has finished: one of his five lines.
    const seen = this.seen;
    this.seen = Object.fromEntries(all.map(a => [a.address, a.status]));
    for (const a of all) {
      if (!layoutOptions().voices || !seen || seen[a.address] === a.status || !map[a.address]) continue;
      if (a.status === "blocked" || a.status === "done")
        playSound(`mods/mafia/sounds/${map[a.address]}/${1 + Math.floor(Math.random() * 5)}.mp3`);
    }
    const list = all.slice().sort((a, b) =>
      (b.pinned - a.pinned) || (URGENCY[a.status] - URGENCY[b.status]) || (b.seq - a.seq));
    setAgentOrder(list.map(a => a.address));
    const count = div().flex_none().font_family(TYPEWRITER).text_size(12).text_color(t.dim).child(String(list.length));

    const row = (a) => {
      const man = CREW.find(c => c.key === map[a.address]);
      const program = a.pane_name || a.program?.name || a.app || a.address;
      const title = clean(a.title);
      const job = title && title !== a.address && title !== program ? title : `${a.space_name} · ${T.chapter} ${a.tab_index}`;
      const ink = a.status === "blocked" ? t.blocked : a.status === "done" ? t.done : a.status === "working" ? t.working : t.dim;
      return h_flex().id(`crew-${a.address}`).flex_none().h(56).px(10).gap(10).items_center().cursor_pointer()
        .when(a.focused, el => el.bg(t.selected + "cc"))
        .hover(st => st.bg(a.focused ? t.selected + "cc" : t.hover + "aa"))
        .on_click(() => run("agent.focus", { terminal: a.address }))
        .child(portrait(t, man, 40, a.focused || a.status === "blocked"))
        .child(v_flex().flex_1().min_w(0)
          .child(h_flex().gap(6).items_center()
            .child(div().flex_none().text_size(14).font_bold().text_color(t.foreground).child(man ? man.name : T.associate))
            .child(div().flex_1().min_w(0).truncate().font_family(TYPEWRITER).text_size(11).text_color(t.dim).child(man ? T.roles[man.key] : program)))
          .child(div().truncate().text_size(11.5).text_color(t.muted).child(`${program}: ${job}`))
          .child(div().font_family(TYPEWRITER).text_size(11).text_color(ink).child(T.words[a.status] ?? a.status)))
        .child(statusMark(t, a.status, false) ?? div().w(7));
    };

    return v_flex().id("crew").size_full().bg(SHADE)
      .child(heading(t, T.family, count))
      .when(list.length === 0, el => el.child(div().px(14).py(8).font_family(TYPEWRITER).text_size(12).text_color(t.dim)
        .child(T.emptyBar)))
      .child(v_flex().id("crew-list").flex_1().min_h(0).overflow_y_scrollbar().children(list.map(row)));
  }
}
