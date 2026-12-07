import React, { useState } from 'react'
import { Frame, R, Icon, useStep, fmt } from '../engine/core.jsx'
import { F, facts, C, ENTITY, P } from '../data/index.js'

// ---------- Looker Studio demo ----------
// Screenshot of the one-page museum report (1800×1347). The red ring sits on the Museum drop-down,
// positioned in % of the screenshot so it stays on target at any size. In the right column, a
// left-pointing arrow sits level with the ring (ring centre = 6.9% of the height) and reaches back
// across the 60px gap to it; the open menu sits below. The link opens the live report (viewers need
// access to it in Looker Studio).
const LOOKER_URL = 'https://datastudio.google.com/reporting/fafa2d36-70ba-4e15-9ca9-76ddbe07f4fa'
export function Looker({ s }) {
  return (
    <Frame s={s} theme="light" window="Looker Studio connected to the warehouse" sources={['looker']}>
      <div style={{ display: 'flex', gap: 60, height: '100%' }}>
        <div style={{ height: '100%', aspectRatio: '1800 / 1347', flex: 'none', position: 'relative' }}>
          <img src="./img/looker-report.png" alt="Looker Studio page: Museums Last Week Attendance" style={{ width: '100%', height: '100%', display: 'block', borderRadius: 8, boxShadow: '0 20px 60px rgba(0,0,0,.18)', border: '1px solid rgba(0,0,0,.1)' }} />
          {/* ring on the Museum drop-down */}
          <div style={{ position: 'absolute', left: '71.2%', top: '4.4%', width: '26.5%', height: '5%', border: `6px solid ${C.accent}`, borderRadius: 8, boxShadow: '0 0 0 6px rgba(166,25,46,.18)' }} />
        </div>
        <div style={{ flex: 1, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* arrow back to the ring, with its label */}
          <div style={{ position: 'absolute', top: '6.9%', left: -88, transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="120" height="44" viewBox="0 0 120 44"><path d="M116 22 H8 M24 6 L6 22 L24 38" stroke={C.accent} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div style={{ background: C.accent, color: '#fff', fontSize: 24, fontWeight: 600, padding: '8px 20px', borderRadius: 6, whiteSpace: 'nowrap' }}>Pick a museum</div>
          </div>
          <img src="./img/looker-dropdown.png" alt="Museum drop-down: All Museums, Heinz History Center, Fort Pitt, Meadowcroft" style={{ width: 360, display: 'block', marginTop: 100, borderRadius: 8, border: `6px solid ${C.accent}`, boxShadow: '0 14px 40px rgba(0,0,0,.2)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 36 }}>
            {[['link', 'Reads the same BigQuery tables'], ['users', 'Staff keep a tool they know'], ['check', 'No more pasted numbers']].map(([i, t]) => (
              <div key={t} style={{ display: 'flex', gap: 18, alignItems: 'center', fontSize: 26 }}><Icon name={i} size={38} color={ENTITY.looker} />{t}</div>
            ))}
          </div>
          <a href={LOOKER_URL} target="_blank" rel="noreferrer" style={{ marginTop: 'auto', display: 'block', padding: '16px 22px', borderRadius: 8, border: `2px solid ${ENTITY.looker}`, background: '#fbf8f3', color: C.ink, textDecoration: 'none' }}>
            <div style={{ fontSize: 26, fontWeight: 600, color: ENTITY.looker }}>Open the live report ↗</div>
            <div className="mono" style={{ fontSize: 15, opacity: .7, marginTop: 6, wordBreak: 'break-all' }}>{LOOKER_URL}</div>
          </a>
        </div>
      </div>
    </Frame>
  )
}

// ---------- tool choice: balance ----------
export function ToolChoice({ s }) {
  // pros get a check in the tool's colour; cons get a dash and slightly muted text
  const side = (name, col, price, pros, cons = []) => (
    <div className="card" style={{ borderTop: `8px solid ${col}`, display: 'flex', flexDirection: 'column' }}>
      <div className="disp" style={{ fontSize: 46, fontWeight: 600 }}>{name}</div>
      <div style={{ marginTop: 18 }}><span className="hero" style={{ fontSize: 96, color: col }}>{price}</span><span className="mono" style={{ fontSize: 22, opacity: .6, marginLeft: 14 }}>per user / yr</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
        {pros.map((p) => <div key={p} style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 26 }}><Icon name="check" size={30} color={col} />{p}</div>)}
        {cons.map((p) => <div key={p} style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 26, opacity: .75 }}><Icon name="minus" size={30} color={C.accent} />{p}</div>)}
      </div>
    </div>
  )
  return (
    <Frame s={s} theme="light" window="Either tool reads the same warehouse" sources={['pbiRate', 'research']}>
      {/* one row as tall as the longer card, centred; both cards stretch to it */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px 1fr', alignContent: 'center', alignItems: 'stretch', height: '100%', paddingBottom: 30 }}>
        {side('Power BI · recommended', ENTITY.powerbi, F.pbiRate.label, ['Faster dashboards', 'A real data model, with table relationships', 'Staff sign in with their Microsoft accounts', 'Scheduled email reports and data alerts', 'Workflows with Power Automate'])}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <Icon name="db" size={70} color={ENTITY.bigquery} />
          <div className="mono" style={{ fontSize: 20, textAlign: 'center', opacity: .7 }}>same<br />BigQuery<br />warehouse</div>
        </div>
        {side('Looker Studio · fallback', ENTITY.looker, '$0', ['Free at any size', 'Staff already use it'], ['Tables merged in blends, no data model', 'Viewers need a Google account', 'Scheduled PDF emails only, no alerts'])}
      </div>
    </Frame>
  )
}

// ---------- before / after ----------
export function BeforeAfter({ s }) {
  const step = useStep()
  const before = [['sheet', 'Type weather & events into Sheets'], ['table', 'Export ACME to Excel, paste'], ['ticket', 'Copy RAD Staycation sales'], ['refresh', 'Refresh & check 19 pages']]
  return (
    <Frame s={s} theme="dark" window="Weekly report workflow" sources={['manuals', 'buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, height: '100%' }}>
        <div style={{ opacity: step >= 1 ? .45 : 1, transition: 'opacity .4s' }}>
          <div className="kicker">Before · Monday morning</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 28 }}>
            {before.map(([i, t], k) => (
              <div key={t} className="card" style={{ padding: '22px 28px', display: 'flex', gap: 22, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 20, color: C.accentSoft }}>0{k + 1}</span>
                <Icon name={i} size={36} /><span style={{ fontSize: 26 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <R at={1}>
          <div className="kicker">After</div>
          <div style={{ marginTop: 28, background: C.accent, borderRadius: 6, padding: 50, height: 'calc(100% - 60px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 26, opacity: .9 }}><Icon name="clock" size={40} /> Data refreshes on a schedule; only convention events are typed in</div>
            <div>
              <Icon name="chart" size={90} />
              <div className="disp" style={{ fontSize: 58, fontWeight: 600, marginTop: 20, lineHeight: 1.08 }}>Open the dashboard.</div>
              <div style={{ fontSize: 26, marginTop: 14, opacity: .85 }}>Already up to date.</div>
            </div>
          </div>
        </R>
      </div>
    </Frame>
  )
}

// ---------- recap: four steps with one number each ----------
export function Recap({ s }) {
  const it = [
    ['search', 'Assessed', F.manualPipelines.label, 'manual pipelines'],
    ['scale', 'Compared', F.platforms.label, 'warehouse platforms'],
    ['building', 'Benchmarked', F.peersContacted.label, 'peer museums contacted'],
    ['db', 'Built', F.acmeCheckins.label, 'check-ins in one warehouse'],
  ]
  return (
    <Frame s={s} theme="light" window="Project Sep – Nov 2026" sources={['manuals', 'research', 'peers', 'buildLog']}>
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', left: 50, right: 50, top: 'calc(50% - 175px)', height: 2, background: 'rgba(0,0,0,.15)' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 40, position: 'relative' }}>
          {it.map(([i, v, n, l], k) => (
            <R at={k + 1} key={v}>
              <div style={{ width: 100, height: 100, borderRadius: 50, background: k === 3 ? C.accent : C.ink, display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name={i} size={46} /></div>
              <div className="disp" style={{ fontSize: 36, fontWeight: 600, marginTop: 34 }}>{v}</div>
              <div className="hero" style={{ fontSize: k === 3 ? 110 : 170, marginTop: 40, color: k === 3 ? C.accent : C.ink }}>{n}</div>
              <div style={{ fontSize: 25, marginTop: 16, opacity: .72 }}>{l}</div>
            </R>
          ))}
        </div>
      </div>
    </Frame>
  )
}

// ---------- takeaways: infographic cards ----------
export function Takeaways({ s }) {
  const card = { display: 'flex', flexDirection: 'column', padding: 44 }
  return (
    <Frame s={s} theme="dark" window="Year-one costs · validation FY25–FY26" sources={['research', 'buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36, height: '100%', alignItems: 'center' }}>
        <R at={1} className="card" style={card}>
          <div className="kicker">01 · Cost</div>
          <div style={{ height: 300, display: 'flex', alignItems: 'center' }}><span className="hero" style={{ fontSize: 220, color: '#8fb0cf' }}>$0</span></div>
          <h3>The warehouse runs free in year one</h3>
          <p>BigQuery’s free tier covers HHC’s current data.</p>
        </R>
        <R at={2} className="card" style={card}>
          <div className="kicker">02 · Decision</div>
          <div style={{ height: 300, display: 'flex', alignItems: 'flex-end', gap: 40, paddingBottom: 10, marginTop: 10 }}>
            {[['Looker', 0, ENTITY.looker], ['Power BI', 504, ENTITY.powerbi]].map(([n, v, c]) => (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="disp" style={{ fontSize: 40, fontWeight: 600 }}>${v}</span>
                <div style={{ width: 130, height: v ? 170 : 6, background: c, marginTop: 10, borderRadius: 2 }} />
                <span className="mono" style={{ fontSize: 20, opacity: .65, marginTop: 10 }}>{n}</span>
              </div>
            ))}
          </div>
          <h3>The reporting tool is the real cost decision</h3>
          <p>We recommend Power BI: {F.pbiYear1.label} a year for 10 users ({F.pbiRate.label} each).</p>
        </R>
        <R at={3} className="card" style={card}>
          <div className="kicker">03 · Trust</div>
          <div style={{ height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
            {[['FY25', F.matchFY25.label, .6], ['FY26', F.matchFY26.label, 2.4]].map(([fy, l, v]) => (
              <div key={fy}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22 }}><span className="mono" style={{ opacity: .65 }}>{fy}</span><span className="disp" style={{ fontSize: 44, fontWeight: 600, color: C.accentSoft }}>{l}</span></div>
                <div style={{ height: 10, background: 'rgba(255,255,255,.1)', marginTop: 8, borderRadius: 2 }}><div style={{ width: `${(v / 5) * 100}%`, height: '100%', background: C.accentSoft, borderRadius: 2 }} /></div>
              </div>
            ))}
            <div className="mono" style={{ fontSize: 20, opacity: .5 }}>our total vs HHC’s own count · bar scale 0–5%</div>
          </div>
          <h3>Data validated against HHC’s own numbers</h3>
          <p>Our yearly ACME totals are within 2.4% of the totals HHC counts itself.</p>
        </R>
      </div>
    </Frame>
  )
}

// ---------- limitations: icon cards ----------
export function Limitations({ s }) {
  const it = [
    ['cart', 'Shopify is mock data', 'Online and in-store sales are simulated until a live store connection is set up.'],
    ['ticket', 'ACME uses a sandbox API', 'Check-ins come from ACME’s test environment, not live production data.'],
    ['map', 'ArcGIS map is manual', 'The monthly zip-code map is still built by hand.'],
    ['calendar', 'Convention events are manual', 'Typed in by hand from pittsburghcc.com/events; we found no API to pull them automatically.'],
    ['dollar', 'Billing is not in HHC’s name yet', 'BigQuery billing runs on a team member’s credit card and needs to move to an HHC account.'],
  ]
  return (
    <Frame s={s} theme="light" window="Prototype as of Dec 6, 2026" sources={['buildLog', 'report']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'repeat(3,1fr)', gap: 24, height: '100%', paddingBottom: 30 }}>
        {it.map(([i, t, d], k) => (
          <R at={k + 1} key={t} className="card" style={{ display: 'flex', gap: 34, alignItems: 'center', padding: '20px 36px', gridColumn: k === it.length - 1 ? '1 / -1' : undefined }}>
            <div style={{ width: 110, height: 110, borderRadius: 8, background: 'rgba(166,25,46,.08)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name={i} size={54} color={C.accent} /></div>
            <div><h3>{t}</h3><p>{d}</p></div>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- recommendations ----------
export function Recs({ s }) {
  const it = [
    ['shield', 'Move billing to HHC', 'Replace the team member’s credit card with an HHC account, plus a budget alert and a daily query limit.'],
    ['key', 'Move sources to live keys', 'Connect ACME and Shopify with HHC-owned production credentials.'],
    ['chart', 'Adopt Power BI', `${F.pbiRate.label} per person per year; Looker Studio stays a free fallback on the same warehouse.`],
  ]
  return (
    <Frame s={s} theme="dark" window="Recommended next 90 days" sources={['research', 'bqPricing', 'pbiRate', 'report']}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, height: '100%', justifyContent: 'center' }}>
        {it.map(([i, t, d], k) => (
          <R at={k + 1} key={t} style={{ display: 'grid', gridTemplateColumns: '170px 90px 560px 1fr', alignItems: 'center', padding: '34px 0', borderTop: '1px solid rgba(255,255,255,.15)' }}>
            <span className="hero" style={{ fontSize: 110, color: C.accentSoft }}>{k + 1}</span>
            <Icon name={i} size={52} />
            <span className="disp" style={{ fontSize: 42, fontWeight: 600 }}>{t}</span>
            <span style={{ fontSize: 27, opacity: .78 }}>{d}</span>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- future work: roadmap ----------
export function Future({ s }) {
  const it = [['ticket', 'Go live with ACME and Shopify', 'Production connections, a handoff for the next capstone team'], ['map', 'Automate the zip-code map', 'BigQuery → ArcGIS, monthly'], ['calendar', 'Automate convention events', 'Find an API or feed behind pittsburghcc.com/events, typed in by hand today'], ['plus', 'Add more systems', 'Humanitru, Constant Contact, through the same model']]
  return (
    <Frame s={s} theme="light" window="After the project" sources={['buildLog', 'report']}>
      <svg width="1696" height="140" viewBox="0 0 1696 140" style={{ marginTop: 40 }}>
        <line x1="0" x2="1640" y1="70" y2="70" stroke={C.ink} strokeWidth="3" />
        <path d="M1640 52 L1676 70 L1640 88 Z" fill={C.ink} />
        {it.map((_, k) => <circle key={k} cx={67 + k * 434} cy="70" r="26" fill={C.accent} />)}
      </svg>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 40, marginTop: 20 }}>
        {it.map(([i, t, d], k) => (
          <R at={k + 1} key={t} style={{ paddingLeft: 40 }}>
            <Icon name={i} size={54} color={C.accent} />
            <div className="disp" style={{ fontSize: 38, fontWeight: 600, marginTop: 24 }}>{t}</div>
            <div style={{ fontSize: 26, opacity: .72, marginTop: 12 }}>{d}</div>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- behind the scenes: how the deck was built ----------
export function Behind({ s }) {
  const st = [
    ['users', 'Team supplies content', 'Research, figures, requirements, design preferences and feedback.'],
    ['refresh', 'Iterate with Claude', 'Built section by section in conversation, then refined after every review.'],
    ['layers', 'Slides written as code', 'React components draw each layout, chart, animation and click-through.'],
    ['link', 'GitHub workflow', 'Every change on its own branch with a preview link; checks on timing and facts before it joins main.'],
    ['globe', 'Shared as a link', 'A web page that opens in any browser, not a PowerPoint file.'],
  ]
  return (
    <Frame s={s} theme="dark" window="Claude (Anthropic) · GitHub · Cloudflare Pages" sources={['repo']}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
          {st.map(([i, t, d], k) => (
            <div key={t} className="card" style={{ minHeight: 400, display: 'flex', flexDirection: 'column', padding: 32, borderTop: `6px solid ${k === 1 ? C.accentSoft : '#f1ece4'}` }}>
              <span className="mono" style={{ fontSize: 22, color: C.accentSoft }}>0{k + 1}</span>
              <Icon name={i} size={56} color={k === 1 ? C.accentSoft : '#f1ece4'} style={{ marginTop: 30 }} />
              <div className="disp" style={{ fontSize: 32, fontWeight: 600, marginTop: 34, lineHeight: 1.12, minHeight: 72 }}>{t}</div>
              <div style={{ fontSize: 22, opacity: .72, marginTop: 14, lineHeight: 1.4 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 34, fontSize: 25 }}>
          <Icon name="refresh" size={32} color={C.accentSoft} />
          <span style={{ opacity: .85 }}>Steps 2 to 4 repeated for every section and every round of feedback.</span>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 22, opacity: .6 }}>hhc-capstone-final-deck.pages.dev</span>
        </div>
      </div>
    </Frame>
  )
}

// ---------- Q&A ----------
export function QA({ s }) {
  return (
    <div className="slide dark" style={{ padding: 0 }}>
      <div className="photo" style={{ backgroundImage: 'url(./img/bottles.jpg)' }} />
      <div className="photo-fade-b" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(18,18,18,.85), rgba(18,18,18,.2))' }} />
      <div style={{ position: 'absolute', left: 112, bottom: 120 }}>
        <div className="mono" style={{ fontSize: 22, color: C.accentSoft, letterSpacing: '.08em', textTransform: 'uppercase' }}>Thank you</div>
        <h1 className="disp" style={{ fontSize: 180, fontWeight: 600, lineHeight: .95, letterSpacing: '-.04em', marginTop: 20 }}>Questions?</h1>
        <div style={{ fontSize: 26, marginTop: 40, opacity: .85 }}>{Object.values(P).map((p) => p.name).join('  ·  ')}</div>
        <div className="mono" style={{ fontSize: 20, marginTop: 14, opacity: .55 }}>{facts.meta.team} · {facts.meta.client}</div>
      </div>
    </div>
  )
}

// ---------- final deliverables ----------
export function Deliverables({ s }) {
  const d = [
    ['db', 'BigQuery data warehouse', `${F.martTables.label} report-ready tables in ${F.layers.label} layers; ACME on a sandbox API, Shopify on mock data`, ENTITY.bigquery],
    ['chart', 'Power BI dashboard', `${F.pbiPages.label} pages replacing ${F.lookerPages.label}, with location and period selectors`, ENTITY.powerbi],
    ['sheet', 'Warehouse documentation', 'Architecture, table guide and build log so a small team can run it', C.ink],
    ['scale', 'Platform & pricing research', `${F.platforms.label} platforms compared, with year-one costs for every setup`, C.ink],
    ['dollar', 'Grant options', `${facts.grants.length} grants HHC could apply for to fund next steps`, C.accent],
  ]
  return (
    <Frame s={s} theme="dark" window="Handed over December 2026" sources={['buildLog', 'research', 'grants']}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24, height: '100%', alignItems: 'center' }}>
        {d.map(([i, t, x, c], k) => (
          <div key={t} className="card" style={{ minHeight: 460, display: 'flex', flexDirection: 'column', borderTop: `6px solid ${c === C.ink ? '#f1ece4' : c}`, padding: 34 }}>
            <span className="mono" style={{ fontSize: 22, color: C.accentSoft }}>0{k + 1}</span>
            <Icon name={i} size={60} color={c === C.ink ? '#f1ece4' : c} style={{ marginTop: 40 }} />
            <div className="disp" style={{ fontSize: 34, fontWeight: 600, marginTop: 'auto', lineHeight: 1.12 }}>{t}</div>
            <div style={{ fontSize: 22, opacity: .72, marginTop: 14, lineHeight: 1.4 }}>{x}</div>
          </div>
        ))}
      </div>
    </Frame>
  )
}
