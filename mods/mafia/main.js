// The Family: a 1930s mob-town layout for Herdr. One mod, in roles; the layout
// gives each copy props { role }:
//   masthead     the newspaper masthead across the top, window buttons
//   territories  spaces
//   crew         agents
//   jobs         the shown space's tabs, Files and Changes
//   dossier      a pane's header
//   ticker       the bottom news line and clock
//   map          Lost Heaven, with the boys who wait for the Don

import { View, div } from "gpui-kit";
import { props } from "herdr";
import Masthead from "./masthead.js";
import Territories from "./territories.js";
import Crew from "./crew.js";
import Jobs from "./jobs.js";
import Dossier from "./dossier.js";
import Ticker from "./ticker.js";
import LostHeaven from "./map.js";

const ROLES = { masthead: Masthead, territories: Territories, crew: Crew, jobs: Jobs, dossier: Dossier, ticker: Ticker, map: LostHeaven };

export default class Mafia extends View {
  init(p, cx) {
    const pr = props() ?? p ?? {};
    const R = ROLES[pr.role];
    this.role = R ? new R() : null;
    this.role?.init?.(pr, cx);
  }

  render(cx) {
    if (!this.role) return div().child(`mafia: no role "${props()?.role}"`);
    return this.role.render(cx);
  }
}
