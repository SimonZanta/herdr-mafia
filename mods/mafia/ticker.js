import { div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { agents, theme, run, layoutOptions } from "herdr";
import { TYPEWRITER, SHADE_DEEP, CREW, DON, crewFor, portrait, text } from "./kit.js";

// Czech dub lines (hrej.cz, dabingforum.cz) first; the rest are the Mafia wiki's English lines, translated.
// English: Salieri's "gratitude" line is the game's (Wikiquote); the rest are translated back from the Czech.
const LINES = {
  cs: [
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
  ],
  en: [
  ["paulie", "Yeah, yeah, that ain't a bad idea at all!"],
  ["salieri", "Paulie, Paulie, easy. Nobody's gonna kill nobody, understand?"],
  ["tommy", "PAULIEEE!"],
  ["paulie", "What the hell do these bastards think this is? Some goddamn amusement park or what?"],
  ["ralph", "H-h-here's your c-c-coffee."],
  ["salieri", "I show my gratitude to those people that help me, and there aren't many left that betrayed me. Capiche?"],
  ["paulie", "Good, I like that, nice and easy. Everything's gonna be fine."],
  ["frank", "Remember, never take your work home. It only brings trouble."],
  ["ralph", "It's n-no r-racing machine, heh-heh, but it sh-should do you."],
  ["vincenzo", "What can I do for you two?"],
  ["tommy", "Seemed to me that no matter how strong a guy is, there's always somebody stronger to take him down."],
  ["luigi", "You're a gentleman, and you've got a lot of respect in this neighborhood."],
  ["sam", "Sorry, Tom. But our business has its rules."],
  ["salieri", "Every decision I make is for the good of the business and my boys."],
  ["ralph", "D-d-do you know how to g-g-get into one of those, T-Tommy?"],
  ["paulie", "Every small-time wiseguy falls asleep dreaming of that one last big score."],
  ["frank", "I'm teaching you how things work around here, so it don't choke you one day."],
  ["sam", "Friendship ain't worth shit."],
  ],
};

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
        if (new Date().getMinutes() % 2 === 0) this.line = (this.line + 1) % LINES.cs.length;
        cx.notify();
      }
    });
  }

  render() {
    const t = theme();
    const T = text();
    const list = agents();
    const count = s => list.filter(a => a.status === s).length;
    const blocked = list.find(a => a.status === "blocked");
    const done = list.find(a => a.status === "done");
    const working = count("working");
    const who = a => crewFor(a.address)?.name ?? T.oneOfTheBoys;
    const [key, quote] = (LINES[layoutOptions().language] ?? LINES.cs)[this.line];
    const speaker = blocked ? crewFor(blocked.address) : done ? crewFor(done.address) : [DON, ...CREW].find(c => c.key === key);
    let news = T.quote(speaker.name, quote);
    if (done) news = T.quote(who(done), T.isDone);
    if (blocked) news = T.quote(who(blocked), T.needsTalk);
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
      .child(div().flex_none().text_color(t.dim).child(T.tally(working, count("done"), list.length)))
      .child(div().w(1).h(14).bg(t.border).flex_none())
      .child(div().flex_none().text_color(t.accent).child(this.time));
  }
}
