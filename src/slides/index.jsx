import React from 'react'
import * as O from './open.jsx'
import * as Rs from './research.jsx'
import * as Ch from './choice.jsx'
import * as B from './build.jsx'
import * as D from './dash.jsx'
import * as Cl from './close.jsx'
import * as A from './appendix.jsx'

const div = (photo, pos, tint) => ({ s }) => <O.Divider s={s} photo={photo} pos={pos} tint={tint} />

// slide id (script.json) → component
export default {
  cover: O.Cover, agenda: O.Agenda, client: O.Client, ask: O.Ask, terms: O.Terms, issues: O.Issues, findings: O.Findings, sites: O.Sites, hook: O.Hook, team: O.Team, cost: O.Cost, problem: O.Problem, value: O.Value, question: O.Question,
  'div-research': div('collections.jpg', '60% 50%'),
  approach: Rs.Approach, platforms: Rs.Platforms, fit: Rs.Fit, setaside: Rs.SetAside, museums: Rs.Museums, budgets: Rs.Budgets, peers: Rs.Peers, nobest: Rs.NoBest,
  'div-choice': div('bottle.jpg', '70% 50%'),
  configs: Ch.Configs, slider: Ch.Slider, native: Ch.Native, freetier: Ch.FreeTier, whypbi: Ch.WhyPBI, vstools: Ch.VsTools, search: Ch.Search, limits: Ch.Limits,
  'div-build': div('collections2.jpg', '50% 50%', true),
  architecture: B.Architecture, timeline: B.Timeline, schema: B.Schema, volume: B.Volume, validation: B.Validation, integrity: B.Integrity, smallteam: B.SmallTeam, status: B.Status, handoff: B.Handoff,
  'div-dash': div('rogers.jpg', '40% 50%'),
  consolidate: D.Consolidate, location: D.Location, webpage: D.WebPage, period: D.Period, zipmap: D.ZipMap,
  'div-close': div('bottles.jpg', '50% 50%'),
  looker: Cl.Looker, toolchoice: Cl.ToolChoice, beforeafter: Cl.BeforeAfter, recap: Cl.Recap, takeaways: Cl.Takeaways, limitations: Cl.Limitations, recs: Cl.Recs, future: Cl.Future, qa: Cl.QA, deliverables: Cl.Deliverables, behind: Cl.Behind,
  'app-costs': A.AppCosts, 'app-free': A.AppFree, 'app-tables': A.AppTables, 'app-checks': A.AppChecks, 'app-grants': A.AppGrants, 'app-method': A.AppMethod, 'app-refs': A.AppRefs,
}
