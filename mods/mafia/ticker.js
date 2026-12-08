import { div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { agents, theme, run } from "herdr";
import { TYPEWRITER, SHADE_DEEP, CREW, DON, crewFor, portrait } from "./kit.js";

// Czech dub lines (hrej.cz, dabingforum.cz) first; the rest are the Mafia wiki's English lines, translated.
const LINES = [
  ["paulie", "Jojojo, to vůbec není špatnej nápad!"],
  ["salieri", "Paulie, Paulie klid. Nikdo nebude nikoho zabíjet, rozumíš?"],
  ["tommy", "PAULÍÍÍ!"],
  ["paulie", "Co si to kurva ty parchanti vo sobě do prdele myslej? Že je to tady ňákej zasranej lunapark nebo co?"],
  ["ralph", "T-t-tady máš t-t-tvoje k-k-kafe."],
  ["salieri", "Umím se odvděčit těm, kdo mi pomáhaj. A těch, co mě zradili, už moc nezbylo... Capisci?"],
  ["paulie", "Dobrý, to se mi líbí, pěkně v klidu. Všechno bude v cajku."],
  ["frank", "Pamatuj, práci si nikdy nenos domů. To přináší jen potíže."],
  ["ralph", "N-není to žádná z-závodní mašina, he-he, ale m-mělo by ti to stačit."],
  ["vincenzo", "Co pro vás dva můžu udělat?"],
  ["tommy", "Zdálo se mi, že ať je kdo jakkoli silnej, vždycky se najde někdo silnější, kdo ho sejme."],
  ["luigi", "Jste gentleman a v týhle čtvrti máte velkej respekt."],
  ["sam", "Promiň, Tome. Ale náš byznys má svý pravidla."],
  ["salieri", "Každý moje rozhodnutí je pro dobro podniku a mých chlapců."],
  ["ralph", "V-v-víš, jak se d-d-dostat do jedný z t-těch, T-Tommy?"],
  ["paulie", "Každej malej mafián usíná se snem o tý poslední velký trefě."],
  ["frank", "Učím tě, jak to tu chodí, aby tě to jednou nezadusilo."],
  ["sam", "Přátelství nestojí za hovno."],
];

function clock() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

// The bottom line: what the boys say, and the time.
export default class Ticker {
  init(_props, cx) {
    this.time = clock();
    this.line = 0;
    cx.timer.every(15000, (cx) => {
      const now = clock();
      if (now !== this.time) {
        this.time = now;
        if (new Date().getMinutes() % 2 === 0) this.line = (this.line + 1) % LINES.length;
        cx.notify();
      }
    });
  }

  render() {
    const t = theme();
    const list = agents();
    const count = s => list.filter(a => a.status === s).length;
    const blocked = list.find(a => a.status === "blocked");
    const done = list.find(a => a.status === "done");
    const working = count("working");
    const who = a => crewFor(a.address)?.name ?? "Jeden z chlapců";
    const [key, quote] = LINES[this.line];
    const speaker = blocked ? crewFor(blocked.address) : done ? crewFor(done.address) : [DON, ...CREW].find(c => c.key === key);
    const news = blocked ? `${who(blocked)}: „Done Salieri, potřebuju s váma mluvit.“`
      : done ? `${who(done)}: „Je to vyřízený, done Salieri.“`
      : `${speaker.name}: „${quote}“`;
    const first = blocked ?? done;

    return h_flex().id("ticker").size_full().px(10).gap(10).items_center().bg(SHADE_DEEP)
      .border_t_1().border_color(t.border).font_family(TYPEWRITER).text_size(12.5)
      .child(portrait(t, speaker, 20, Boolean(blocked)))
      .child(div().id("ticker-news").flex_1().min_w(0).truncate()
        .text_color(blocked ? t.blocked : t.muted)
        .when(Boolean(blocked), el => el.loop("opacity", { from: 0.55, to: 1, period: 1400 }))
        .when(Boolean(first), el => el.cursor_pointer().hover(s => s.text_color(t.foreground))
          .on_click(() => run("agent.focus", { terminal: first.address })))
        .child(news))
      .child(div().flex_none().text_color(t.dim).child(`${working} na akci · ${count("done")} hotovo · ${list.length} v rodině`))
      .child(div().w(1).h(14).bg(t.border).flex_none())
      .child(div().flex_none().text_color(t.accent).child(this.time));
  }
}
