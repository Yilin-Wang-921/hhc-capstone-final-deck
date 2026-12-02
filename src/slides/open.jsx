import React from 'react'
import { Frame, R, RG, Icon, SvgIcon, useStep, fmt, slideNo } from '../engine/core.jsx'
import { F, P, SECTIONS, SLIDES, facts, C, ENTITY, sectionOf } from '../data/index.js'
import { SitesMap } from '../components/maps.jsx'

const img = (n) => `./img/${n}`

// ---------- divider used by every presenter section ----------
export function Divider({ s, photo = 'bottle.jpg', pos = 'center', tint = false }) {
  const sec = sectionOf(s.section)
  const who = P[sec.presenter]
  return (
    <div className="slide dark" style={{ padding: 0 }}>
      <div className={tint ? 'duo-wrap' : ''} style={{ position: 'absolute', inset: 0 }}>
        <div className={`photo ${tint ? 'duo' : ''}`} style={{ backgroundImage: `url(${img(photo)})`, backgroundPosition: pos }} />
      </div>
      <div className="photo-fade-l" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 112, top: 76, zIndex: 2 }} className="label"><span className="num">Section {sec.n}</span><span className="bar" /><span>{who.name}</span></div>
      <div style={{ position: 'absolute', left: 112, bottom: 150, zIndex: 2, maxWidth: 1100 }}>
        <div className="hero" style={{ fontSize: 220, color: C.accentSoft, lineHeight: .8 }}>{sec.n}</div>
        <h1 className="disp" style={{ fontSize: 96, fontWeight: 600, lineHeight: 1.02, marginTop: 40 }}>{sec.title}</h1>
        <p style={{ fontSize: 32, marginTop: 26, opacity: .8, maxWidth: 900 }}>{sec.subtitle}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 48 }}>
          <span style={{ width: 56, height: 2, background: C.accentSoft }} />
          <span className="disp" style={{ fontSize: 30, fontWeight: 600 }}>{who.name}</span>
          <span className="mono" style={{ fontSize: 20, opacity: .6 }}>{who.role}</span>
        </div>
      </div>
    </div>
  )
}

// ---------- 1 cover ----------
export function Cover({ s }) {
  return (
    <div className="slide dark" style={{ padding: 0 }}>
      <div className="photo" style={{ backgroundImage: `url(${img('cover.jpg')})`, backgroundPosition: '70% 40%', left: 640 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#121212 0%,#121212 33%,rgba(18,18,18,.78) 48%,rgba(18,18,18,.15) 75%,rgba(18,18,18,.05) 100%)' }} />
      <div style={{ position: 'absolute', left: 112, top: 76, zIndex: 2 }} className="label"><span className="num">{facts.meta.date}</span><span className="bar" /><span>Final presentation</span></div>
      <div style={{ position: 'absolute', left: 112, top: 300, width: 1000, zIndex: 2 }}>
        <div className="mono" style={{ fontSize: 22, letterSpacing: '.08em', textTransform: 'uppercase', color: C.accentSoft }}>{facts.meta.client}</div>
        <h1 className="disp" style={{ fontSize: 100, fontWeight: 600, lineHeight: 1.0, letterSpacing: '-.03em', marginTop: 28 }}>Data Warehouse &amp; Reporting Workflow Redesign</h1>
        <p style={{ fontSize: 30, opacity: .78, marginTop: 34, maxWidth: 820 }}>From hand-built weekly reports to one automated, low-cost pipeline.</p>
      </div>
      <div style={{ position: 'absolute', left: 112, bottom: 70, zIndex: 2, display: 'flex', gap: 40, alignItems: 'flex-end' }}>
        <div>
          <div className="mono" style={{ fontSize: 20, opacity: .55, letterSpacing: '.06em', textTransform: 'uppercase' }}>{facts.meta.team}</div>
          <div style={{ fontSize: 24, marginTop: 12, opacity: .9 }}>{Object.values(P).map((p) => p.name).join('  ·  ')}</div>
        </div>
      </div>
    </div>
  )
}

// ---------- 2 agenda ----------
export function Agenda({ s }) {
  const rows = SECTIONS.filter((x) => x.presenter)
  // per-section planned seconds
  const secs = (id) => SLIDES.filter((x) => x.section === id).reduce((a, x) => a + x.seconds, 0)
  return (
    <Frame s={s} theme="light" sources={[]} window="Appendix follows Q&A">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', marginTop: 10 }}>
        {rows.map((r, k) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 400px', alignItems: 'center', padding: '28px 0', borderTop: `1px solid rgba(0,0,0,.14)`, ...(k === rows.length - 1 ? { borderBottom: '1px solid rgba(0,0,0,.14)' } : {}) }}>
            <span className="mono" style={{ fontSize: 26, color: C.accent }}>{r.n}</span>
            <span><span className="disp" style={{ fontSize: 38, fontWeight: 600 }}>{r.title}</span><span style={{ fontSize: 24, opacity: .6, marginLeft: 22 }}>{r.subtitle}</span></span>
            <span style={{ fontSize: 28, fontWeight: 500, textAlign: 'right' }}>{P[r.presenter].name}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}
const fmtMin = (t) => (t ? `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` : '')

// ---------- 3 findings: three hero numbers as horizontal bands ----------
export function Findings({ s }) {
  const items = [
    { n: F.acmeCheckins.label, k: 'Built', t: 'ACME check-ins in one warehouse', d: <>Annual totals within <b>2.4%</b> of HHC's own weekly summary</>, c: C.accentSoft },
    { n: '$0', k: 'Cost', t: 'Warehouse cost in year one', d: <>Power BI adds <b>{F.pbiYear1.label}/yr</b> for {F.pbiUsers.label} users</>, c: '#f1ece4' },
    { n: <>{F.lookerPages.label}<span style={{ opacity: .35, margin: '0 .18em', fontSize: '.7em', verticalAlign: '.12em' }}>→</span>{F.pbiPages.label}</>, k: 'Simplified', t: 'Report pages', d: <>One page per topic, with a location selector instead of per-site copies</>, c: '#f1ece4' },
  ]
  return (
    <Frame s={s} theme="dark" window="ACME Oct 2023 – Jul 2026 · costs are year one" sources={['buildLog', 'research', 'looker']}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        {items.map((it, k) => (
          <R at={k + 1} key={k} style={{ display: 'grid', gridTemplateColumns: '90px 780px 1fr', alignItems: 'center', padding: '26px 0', borderTop: '1px solid rgba(255,255,255,.14)', ...(k === 2 ? { borderBottom: '1px solid rgba(255,255,255,.14)' } : {}) }}>
            <span className="mono" style={{ fontSize: 22, color: C.accentSoft }}>0{k + 1}</span>
            <span className="hero" style={{ fontSize: 150, color: it.c }}>{it.n}</span>
            <span>
              <span className="kicker">{it.k}</span>
              <span className="disp" style={{ display: 'block', fontSize: 40, fontWeight: 600, marginTop: 8 }}>{it.t}</span>
              <span style={{ display: 'block', fontSize: 26, opacity: .78, marginTop: 8 }}>{it.d}</span>
            </span>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- 4 sites map ----------
export function Sites({ s }) {
  const max = Math.max(...facts.sites.map((x) => x.avgDaily))
  return (
    <Frame s={s} theme="dark" window="Average daily check-ins, ACME Oct 2023 – Jul 2026" sources={['buildLog', 'computed']} bodyStyle={{ marginTop: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '640px 1fr', gap: 40, height: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 44 }}>
          <div className="disp" style={{ fontSize: 34, fontWeight: 600, color: C.accentSoft, marginBottom: -8 }}>Average check-ins per day</div>
          {facts.sites.map((x) => (
            <div key={x.id}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span className="disp" style={{ fontSize: 34, fontWeight: 600 }}><span style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 8, background: ENTITY[x.id], marginRight: 16 }} />{x.name}</span>
                <span className="hero" style={{ fontSize: 64 }}>{x.avgDaily}</span>
              </div>
              <div style={{ height: 10, background: 'rgba(255,255,255,.08)', marginTop: 14, borderRadius: 2 }}>
                <div style={{ width: `${(x.avgDaily / max) * 100}%`, height: '100%', background: ENTITY[x.id], borderRadius: 2 }} />
              </div>
              <div className="mono" style={{ fontSize: 20, opacity: .55, marginTop: 10 }}>{x.town}</div>
            </div>
          ))}
        </div>
        <div style={{ position: 'relative' }}><SitesMap w={1050} h={640} /></div>
      </div>
    </Frame>
  )
}

// ---------- 5 Monday timeline ----------
export function Monday({ s }) {
  const steps = [
    { i: 'sheet', t: 'Type in context', d: 'Weather and convention events entered into Google Sheets' },
    { i: 'table', t: 'Export ACME', d: 'Attendance exported to Excel and pasted into the report' },
    { i: 'ticket', t: 'Pull RAD sales', d: 'RAD Staycation sales copied from a separate report' },
    { i: 'refresh', t: 'Refresh & check', d: 'Every Looker Studio page refreshed and checked by hand' },
  ]
  return (
    <Frame s={s} theme="light" window="Current weekly process, autumn 2026" sources={['manuals']}>
      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 'calc(50% - 128px)', height: 2, background: 'rgba(0,0,0,.15)' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 44, position: 'relative' }}>
          {steps.map((x, k) => (
            <R at={k + 1} key={k}>
              <div style={{ width: 104, height: 104, borderRadius: 52, background: k === 3 ? C.accent : C.ink, color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name={x.i} size={50} /></div>
              <div className="mono" style={{ fontSize: 20, marginTop: 34, color: C.accent }}>STEP {k + 1}</div>
              <div className="disp" style={{ fontSize: 38, fontWeight: 600, marginTop: 10 }}>{x.t}</div>
              <div style={{ fontSize: 25, marginTop: 14, opacity: .72, lineHeight: 1.42 }}>{x.d}</div>
            </R>
          ))}
        </div>
        <R at={4} style={{ marginTop: 60, display: 'flex', gap: 16, alignItems: 'center', fontSize: 26 }}>
          <Icon name="person" size={34} color={C.accent} /> All four steps are manual, every week, before anyone can read the numbers.
        </R>
      </div>
    </Frame>
  )
}

// ---------- 6 cost of the workflow: number tiles + system hub ----------
export function Cost({ s }) {
  const sys = ['ACME', 'Excel', 'Google Sheets', 'RAD report', 'GA4', 'Looker Studio']
  const R0 = 250, cx = 330, cy = 320
  return (
    <Frame s={s} theme="light" window="Weekly visitation report" sources={['manuals', 'looker']}>
      <div style={{ display: 'grid', gridTemplateColumns: '700px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
        <svg width="680" height="640" viewBox="0 0 680 640">
          {sys.map((n, k) => {
            const a = (k / sys.length) * Math.PI * 2 - Math.PI / 2
            const x = cx + R0 * Math.cos(a), y = cy + R0 * Math.sin(a)
            return (
              <g key={n}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke={C.accent} strokeWidth="2" strokeDasharray="6 7" />
                <circle cx={x} cy={y} r="58" fill="#fbf8f3" stroke={C.ink} strokeOpacity=".25" />
                <text x={x} y={y + 8} textAnchor="middle" fontSize={n.length > 9 ? 20 : 23} fontWeight="600">{n.length > 12 ? 'Sheets' : n}</text>
              </g>
            )
          })}
          <circle cx={cx} cy={cy} r="76" fill={C.ink} />
          <SvgIcon name="person" x={cx} y={cy - 10} size={50} color="#fff" />
          <text x={cx} y={cy + 42} textAnchor="middle" fontSize="20" fill="#fff" className="t-mono">1 person</text>
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px 70px' }}>
          {[[F.systemsTouched.label, 'systems touched'], [F.manualPipelines.label, 'manual pipelines'], [F.sites.label, 'sites reported'], [F.lookerPages.label, 'Looker pages to check']].map(([n, l], k) => (
            <div key={k} style={{ borderTop: `3px solid ${k === 1 ? C.accent : C.ink}`, paddingTop: 22 }}>
              <div className="hero" style={{ fontSize: 150, color: k === 1 ? C.accent : C.ink }}>{n}</div>
              <div style={{ fontSize: 28, marginTop: 14 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

// ---------- 7 problem flow ----------
export function Problem({ s }) {
  const src = ['ACME tickets', 'Google Analytics', 'Google Ads', 'Shopify', 'Weather & events']
  const dst = ['Looker Studio', 'Weekly report', 'Monthly report']
  const step = useStep()
  return (
    <Frame s={s} theme="dark" window="Current state" sources={['manuals']}>
      <svg width="1696" height="600" viewBox="0 0 1696 600">
        {src.map((n, k) => {
          const y = 40 + k * 112
          return (
            <g key={n}>
              <rect x="0" y={y} width="380" height="84" rx="6" fill="#1f1f1f" stroke="rgba(255,255,255,.16)" />
              <text x="30" y={y + 52} fontSize="28" fill="#f1ece4">{n}</text>
              <RG at={1}><path d={`M380 ${y + 42} C 560 ${y + 42}, 560 300, 700 300`} fill="none" stroke={C.accentSoft} strokeWidth="2.5" strokeDasharray="8 8" /></RG>
            </g>
          )
        })}
        <RG at={1}>
          <rect x="700" y="210" width="300" height="180" rx="8" fill={C.accent} />
          <text x="850" y="282" textAnchor="middle" fontSize="34" fontWeight="600" fill="#fff" className="t-disp">Copy &amp; paste</text>
          <text x="850" y="330" textAnchor="middle" fontSize="22" fill="#fff" opacity=".85" className="t-mono">by hand, weekly</text>
        </RG>
        {dst.map((n, k) => {
          const y = 150 + k * 112
          return (
            <g key={n}>
              <RG at={2}><path d={`M1000 300 C 1120 300, 1120 ${y + 42}, 1260 ${y + 42}`} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="2.5" /></RG>
              <RG at={2}><rect x="1260" y={y} width="436" height="84" rx="6" fill="#f1ece4" />
                <text x="1290" y={y + 52} fontSize="28" fill={C.ink} fontWeight="600">{n}</text></RG>
            </g>
          )
        })}
      </svg>
      <R at={3} style={{ display: 'flex', gap: 60, fontSize: 28, marginTop: 8 }}>
        {[['clock', 'Slow'], ['person', 'Depends on one person'], ['alert', 'Copy errors slip in']].map(([i, t]) => (
          <span key={t} style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon name={i} size={36} color={C.accentSoft} />{t}</span>
        ))}
      </R>
    </Frame>
  )
}

// ---------- 8 business value ----------
export function Value({ s }) {
  const cards = [
    { i: 'eye', who: 'Leadership', t: 'One trusted set of numbers', d: 'Every dashboard reads the same tables, so figures agree across reports.' },
    { i: 'users', who: 'Staff', t: 'Time back from copying', d: 'Hours spent moving data each week go to using it instead.' },
    { i: 'shield', who: 'Organization', t: 'No single point of failure', d: 'The pipeline runs on a schedule and can take on new sources.' },
  ]
  return (
    <Frame s={s} theme="light" sources={['manuals']} window="Benefits of an automated pipeline">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 36, height: '100%', alignItems: 'center', paddingBottom: 20 }}>
        {cards.map((c, k) => (
          <R at={k + 1} key={k} className="card" style={{ display: 'flex', flexDirection: 'column', borderTop: `6px solid ${C.accent}`, padding: 44, minHeight: 470 }}>
            <Icon name={c.i} size={72} color={C.accent} />
            <div className="kicker" style={{ marginTop: 70 }}>{c.who}</div>
            <h3 style={{ marginTop: 14, fontSize: 42 }}>{c.t}</h3>
            <p>{c.d}</p>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- why it matters: the fixed Monday, ending on the main question ----------
export function Question({ s }) {
  const beats = [
    ['clock', '9:00 a.m.', 'The report is already there, refreshed on a schedule.'],
    ['shield', 'One set of numbers', 'Leadership trusts the same figures across all three sites.'],
    ['users', 'Time back', 'No more maintaining and updating data by hand: calculations and refreshes run straight from the sources.'],
  ]
  return (
    <div className="slide crimson" style={{ padding: 0 }}>
      <div style={{ position: 'absolute', inset: 0, opacity: .16 }} className="duo-wrap"><div className="photo duo" style={{ backgroundImage: `url(${img('collections.jpg')})` }} /></div>
      <div style={{ position: 'absolute', left: 112, top: 76 }} className="label"><span className="num">{String(slideNo(s.id)).padStart(2, '0')}</span><span className="bar" /><span>00 · The Challenge</span><span className="bar" /><span>Shirley</span></div>
      <h1 className="disp" style={{ position: 'absolute', left: 112, top: 130, fontSize: 68, fontWeight: 600 }}>Why it matters</h1>
      <div style={{ position: 'absolute', left: 112, top: 250, right: 112, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 50 }}>
        <div className="kicker" style={{ gridColumn: '1 / -1', opacity: .85 }}>Imagine the same Monday, fixed</div>
        {beats.map(([i, h, d], k) => (
          <R at={k + 1} key={h} style={{ borderTop: '2px solid rgba(255,255,255,.5)', paddingTop: 24 }}>
            <Icon name={i} size={48} />
            <div className="disp" style={{ fontSize: 42, fontWeight: 600, marginTop: 18 }}>{h}</div>
            <div style={{ fontSize: 26, opacity: .9, marginTop: 10, lineHeight: 1.4 }}>{d}</div>
          </R>
        ))}
      </div>
      <R at={4} style={{ position: 'absolute', left: 112, right: 112, bottom: 90, background: 'rgba(0,0,0,.22)', borderRadius: 8, padding: '40px 50px' }}>
        <div className="kicker" style={{ opacity: .85 }}>Our main question</div>
        <div className="disp" style={{ fontSize: 50, fontWeight: 600, lineHeight: 1.15, marginTop: 14, textWrap: 'balance' }}>Can HHC get from source systems to dashboards automatically, at low cost, with a small team?</div>
      </R>
    </div>
  )
}

// ---------- hook: Monday, 9:00 a.m. ----------
export function Hook({ s }) {
  const steps = [
    // same four manual steps, in the same order, as the "4+ manual steps" card on the issues slide
    ['table', 'Manually export ACME attendance to Excel'],
    ['refresh', 'Load daily ACME data into the weekly dashboard and record it in a spreadsheet'],
    ['sun', 'Manually record the daily high temperature by looking it up online'],
    ['sheet', 'Type in last year’s attendance for the same weekday'],
  ]
  return (
    <div className="slide dark" style={{ padding: 0 }}>
      <div className="photo" style={{ backgroundImage: `url(${img('collections2.jpg')})`, left: 900, backgroundPosition: '40% 50%' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#121212 0%,#121212 46%,rgba(18,18,18,.82) 62%,rgba(18,18,18,.45) 100%)' }} />
      <div style={{ position: 'absolute', left: 112, top: 76 }} className="label"><span className="num">{String(slideNo(s.id)).padStart(2, '0')}</span><span className="bar" /><span>Shirley</span></div>
      <div style={{ position: 'absolute', left: 112, top: 190, width: 1300 }}>
        <div className="hero" style={{ fontSize: 140, color: C.accentSoft, whiteSpace: 'nowrap' }}>Monday, 9:00 a.m.</div>
        <div className="disp" style={{ fontSize: 52, fontWeight: 600, marginTop: 34, lineHeight: 1.2 }}>Leadership asks: “How many people visited last week?”</div>
        <div style={{ fontSize: 30, opacity: .75, marginTop: 50 }}>Before anyone can answer, a staff member has to:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 28 }}>
          {steps.map(([i, t], k) => (
            <R at={k + 1} key={t} style={{ display: 'flex', gap: 22, alignItems: 'center', fontSize: 34 }}>
              <span className="mono" style={{ fontSize: 22, color: C.accentSoft, width: 40 }}>0{k + 1}</span>
              <Icon name={i} size={38} color="#f1ece4" /><span>{t}</span>
            </R>
          ))}
        </div>
        <R at={4} className="disp" style={{ fontSize: 48, fontWeight: 600, marginTop: 50, color: C.accentSoft }}>Every week, and every month.</R>
      </div>
    </div>
  )
}

// ---------- team bios ----------
export function Team({ s }) {
  const order = ['yilin', 'sneha', 'cindy', 'shirley', 'shentong']
  return (
    <Frame s={s} theme="light" window={facts.meta.team} sources={[]}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 34, height: '100%', alignItems: 'start', alignContent: 'center' }}>
        {order.map((k) => {
          const p = P[k]
          return (
            <div key={k}>
              <div style={{ aspectRatio: '4 / 5', borderRadius: 6, overflow: 'hidden', background: C.paper2 }}>
                <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div className="disp" style={{ fontSize: 34, fontWeight: 600, marginTop: 24 }}>{p.name}</div>
              <div className="mono" style={{ fontSize: 20, color: C.accent, marginTop: 6, textTransform: 'uppercase', letterSpacing: '.05em' }}>{p.role}</div>
              <div style={{ fontSize: 23, opacity: .72, marginTop: 10, lineHeight: 1.4 }}>{p.did}</div>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

// ---------- client: who HHC is ----------
export function Client({ s }) {
  const cl = facts.client
  const st = facts.stakeholders.filter((p) => !/CEO/.test(p.role))
  return (
    <Frame s={s} theme="dark" window="Fiscal figures approximate" sources={['brief', 'caseStudies']}
      bg={<><div className="photo" style={{ backgroundImage: `url(${img('rogers.jpg')})`, left: 1060, backgroundPosition: '30% 50%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#121212 0%,#121212 52%,rgba(18,18,18,.6) 70%,rgba(18,18,18,.25) 100%)' }} /></>}>
      <div style={{ maxWidth: 1000, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        <div className="disp" style={{ fontSize: 52, fontWeight: 600, lineHeight: 1.1 }}>{facts.meta.client}</div>
        <div style={{ fontSize: 26, opacity: .78, marginTop: 18, maxWidth: 900 }}>{cl.mission}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, marginTop: 50 }}>
          {[[String(cl.founded), 'founded'], ['Smithsonian', 'affiliate'], [F.hhcRevenue.label, 'yearly revenue'], ['3', 'sites']].map(([n, l]) => (
            <div key={l} style={{ borderTop: `3px solid ${C.accentSoft}`, paddingTop: 16 }}>
              <div className="hero" style={{ fontSize: n.length > 6 ? 44 : 64, lineHeight: 1.05, height: 68, display: 'flex', alignItems: 'flex-end' }}>{n}</div>
              <div className="mono" style={{ fontSize: 20, opacity: .6, marginTop: 8 }}>{l}</div>
            </div>
          ))}
        </div>
        <div className="kicker" style={{ marginTop: 56 }}>Our contacts</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30, marginTop: 16, maxWidth: 820 }}>
          {st.map((p) => (
            <div key={p.name} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <Icon name="person" size={34} color={C.accentSoft} />
              <div><div style={{ fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap' }}>{p.name}</div><div style={{ fontSize: 20, opacity: .6 }}>{p.role.replace(', IT (primary contact)', ' · main contact').replace(' (sponsor)', ' · sponsor')}</div></div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

// ---------- the ask + constraints ----------
export function Ask({ s }) {
  const asks = [
    ['refresh', 'Make reporting less manual', 'Connect the source systems so reports stop being built by copy-paste, and speed up slow-loading dashboards.'],
    ['db', 'Evaluate a data warehouse', 'One central place to clean and calculate every source first.'],
    ['layers', 'Build a prototype', 'Find what is feasible and recommend how to automate reporting.'],
  ]
  const lim = [
    ['dollar', 'Low cost', 'a hard requirement for a nonprofit'],
    ['lock', 'Data privacy', 'we signed a data privacy agreement'],
    ['key', 'No Power BI licence', 'Google access only, so Pro features stayed untested'],
    ['users', 'Small IT team', 'needs the least maintenance possible'],
  ]
  return (
    <Frame s={s} theme="light" window="Project scope, Sep 2026" sources={['brief']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 600px', gap: 80, height: '100%', alignItems: 'center' }}>
        <R at={1}>
          <div className="kicker">The ask</div>
          {asks.map(([i, t, d], k) => (
            <div key={t} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', alignItems: 'start', padding: '26px 0', borderTop: '1px solid rgba(0,0,0,.14)', marginTop: k ? 0 : 18 }}>
              <span className="hero" style={{ fontSize: 56, color: C.accent }}>{k + 1}</span>
              <div><div className="disp" style={{ fontSize: 36, fontWeight: 600 }}>{t}</div><div style={{ fontSize: 25, opacity: .72, marginTop: 8 }}>{d}</div></div>
            </div>
          ))}
        </R>
        <R at={2} className="card" style={{ padding: 44 }}>
          <div className="kicker">Constraints</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 26 }}>
            {lim.map(([i, t, d]) => (
              <div key={t} style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: 32, background: 'rgba(166,25,46,.09)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name={i} size={34} color={C.accent} /></div>
                <div><div style={{ fontSize: 28, fontWeight: 600 }}>{t}</div><div style={{ fontSize: 22, opacity: .65 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </R>
      </div>
    </Frame>
  )
}

// ---------- key terms, as one flow: sources → pipeline → warehouse → dashboard → leadership ----------
export function Terms({ s }) {
  // same five sources, names and icons as the architecture slide
  const srcs = [['ticket', 'ACME'], ['globe', 'Google Analytics'], ['megaphone', 'Google Ads'], ['cart', 'Shopify'], ['sun', 'Weather & events']]
  const Term = ({ n, d, c = C.accent }) => (
    <div style={{ marginTop: 26 }}>
      <div className="mono" style={{ fontSize: 22, color: c, letterSpacing: '.06em', textTransform: 'uppercase' }}>{n}</div>
      <div style={{ fontSize: 24, opacity: .75, marginTop: 6, lineHeight: 1.35 }}>{d}</div>
    </div>
  )
  const col = { display: 'flex', flexDirection: 'column', alignItems: 'stretch' }
  return (
    <Frame s={s} theme="light" window="Terms used in the rest of the talk" sources={['glossary']}>
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr 300px 1fr 340px 1fr 220px', alignItems: 'start', height: '100%', paddingTop: 30 }}>
        {/* 1 sources */}
        <div style={col}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: 360, justifyContent: 'center' }}>
            {srcs.map(([i, n]) => (
              <div key={n} className="card" style={{ padding: '12px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                <Icon name={i} size={30} color={C.ink} /><span style={{ fontSize: 23, fontWeight: 600, whiteSpace: 'nowrap' }}>{n}</span>
              </div>
            ))}
          </div>
          <Term n="Source systems" d="The tools and outside data HHC relies on." c={C.ink} />
        </div>
        {/* pipeline arrow */}
        <R at={1} style={{ ...col, gridColumn: 'span 1' }}>
          <div style={{ height: 360, display: 'grid', placeItems: 'center', position: 'relative' }}>
            <svg width="110" height="120" viewBox="0 0 110 120"><path d="M6 60 H92 M74 40 L96 60 L74 80" stroke={C.accent} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div style={{ position: 'absolute', top: 70, display: 'grid', placeItems: 'center', width: 64, height: 64, borderRadius: 32, background: C.paper, border: `2px solid ${C.accent}` }}><Icon name="refresh" size={32} color={C.accent} /></div>
          </div>
        </R>
        {/* 2 warehouse */}
        <R at={1} style={col}>
          <div style={{ height: 360, display: 'grid', placeItems: 'center' }}>
            <div style={{ width: 260, height: 300, borderRadius: 14, background: ENTITY.bigquery, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              <Icon name="db" size={96} stroke={1.3} />
              <div className="disp" style={{ fontSize: 34, fontWeight: 600 }}>BigQuery</div>
              <div className="mono" style={{ fontSize: 20, opacity: .8 }}>by Google</div>
            </div>
          </div>
          <Term n="Pipeline & refresh" d="Moves the data in automatically, on a schedule." />
          <Term n="Data warehouse" d="One central store for every source." c={ENTITY.bigquery} />
        </R>
        <R at={2} style={col}>
          <div style={{ height: 360, display: 'grid', placeItems: 'center' }}>
            <svg width="110" height="120" viewBox="0 0 110 120"><path d="M6 60 H92 M74 40 L96 60 L74 80" stroke={C.ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </R>
        {/* 3 dashboards */}
        <R at={2} style={col}>
          <div style={{ height: 360, display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            {[['Power BI', 'Microsoft · our pick', ENTITY.powerbi], ['Looker Studio', 'Google · free · in use', ENTITY.looker]].map(([n, d, c]) => (
              <div key={n} style={{ borderRadius: 10, border: `3px solid ${c}`, background: '#fbf8f3', padding: '18px 22px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 44 }}>
                  {[18, 30, 24, 40, 34].map((h, k) => <div key={k} style={{ width: 16, height: h, background: c, opacity: .85, borderRadius: 2 }} />)}
                </div>
                <div className="disp" style={{ fontSize: 28, fontWeight: 600, marginTop: 10 }}>{n}</div>
                <div className="mono" style={{ fontSize: 20, opacity: .6 }}>{d}</div>
              </div>
            ))}
          </div>
          <Term n="Dashboard" d="Interactive charts built on the warehouse." c={ENTITY.powerbi} />
        </R>
        <R at={3} style={col}>
          <div style={{ height: 360, display: 'grid', placeItems: 'center' }}>
            <svg width="110" height="120" viewBox="0 0 110 120"><path d="M6 60 H92 M74 40 L96 60 L74 80" stroke={C.ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </R>
        {/* 4 people */}
        <R at={3} style={col}>
          <div style={{ height: 360, display: 'grid', placeItems: 'center' }}>
            <div style={{ width: 180, height: 180, borderRadius: 90, background: C.ink, color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name="users" size={84} stroke={1.4} /></div>
          </div>
          <Term n="Leadership" d="Reads the numbers and decides." c={C.ink} />
        </R>
      </div>
    </Frame>
  )
}

// ---------- current issues: latency + manual work ----------
export function Issues({ s }) {
  // sources feeding today's Looker pages; red = slow live connector, ochre = data added by hand
  const TAG = { slow: ['laggy', C.accent], manual: ['manual', C.ochre] }
  const lat = [['ticket', 'ACME', 'manual'], ['globe', 'Google Analytics'], ['megaphone', 'Google Ads'], ['cart', 'Shopify', 'slow'], ['sun', 'Weather & events', 'manual']]
  // the manual steps, spelled out under the "4+" card
  const steps = [
    'ACME attendance exported to Excel and checked by staff',
    'Numbers loaded in Looker, then copy-pasted into Excel',
    'Daily high temperature looked up online and typed in',
    'Last year’s same-weekday attendance typed in',
  ]
  const manual = [
    ['3', 'site copies of each page', 'only the filter differs; a slicer would do'],
    ['1', 'map rebuilt by screenshot', 'the ArcGIS zip-code map, monthly'],
    ['0', 'working ACME connections', 'a past custom connector was abandoned'],
  ]
  return (
    <Frame s={s} theme="light" window="Current workflow, autumn 2026" sources={['meetings', 'brief', 'manuals']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: 70, height: '100%', alignItems: 'start', paddingTop: 40 }}>
        <R at={1}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Icon name="clock" size={46} color={C.accent} /><span className="kicker" style={{ color: C.accent, opacity: 1 }}>Latency</span></div>
          <div className="disp" style={{ fontSize: 44, fontWeight: 600, marginTop: 12 }}>Dashboards are slow to load</div>
          <div style={{ display: 'grid', gridTemplateColumns: '380px 70px 1fr', alignItems: 'center', marginTop: 34 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {lat.map(([i, n, kind]) => {
                const col = TAG[kind]?.[1]
                return (
                  <div key={n} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 16px', borderRadius: 6, background: '#fbf8f3', border: col ? `2px solid ${col}` : '1px solid rgba(0,0,0,.1)' }}>
                    <Icon name={i} size={28} color={col || C.ink} /><span style={{ fontSize: 23, fontWeight: col ? 600 : 400, whiteSpace: 'nowrap' }}>{n}</span>
                    {col && <span className="mono" style={{ fontSize: 20, color: col, marginLeft: 'auto' }}>{TAG[kind][0]}</span>}
                  </div>
                )
              })}
            </div>
            {/* one dashed line per source card (cards ~50px tall on a 60px pitch), coloured like its card */}
            <svg width="70" height="292" viewBox="0 0 70 292">{lat.map(([, n, kind], k) => <path key={n} d={`M0 ${26 + k * 60} C 40 ${26 + k * 60}, 30 146, 70 146`} fill="none" stroke={TAG[kind]?.[1] || C.accent} strokeWidth="2" strokeDasharray="5 5" />)}</svg>
            <div style={{ border: `3px solid ${ENTITY.looker}`, borderRadius: 10, background: '#fbf8f3', padding: 18, height: 240, position: 'relative' }}>
              <div className="mono" style={{ fontSize: 20, color: ENTITY.looker }}>Looker Studio page</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
                {[0, 1, 2, 3].map((k) => <div key={k} style={{ height: 66, borderRadius: 4, background: 'rgba(0,0,0,.07)' }} />)}
              </div>
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 74, height: 74, borderRadius: 37, border: '7px solid rgba(74,107,138,.2)', borderTopColor: ENTITY.looker }} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
            {[['Pages pull from each source, not from one prepared store.'], ['Staff call the Shopify connection the slowest and laggiest.'], ['Speed is one of HHC’s major concerns.']].map(([d]) => (
              <div key={d} style={{ display: 'flex', gap: 14, alignItems: 'baseline', fontSize: 24 }}><span style={{ color: C.accent }}>—</span><span style={{ opacity: .8 }}>{d}</span></div>
            ))}
          </div>
        </R>
        <div style={{ width: 1, height: 620, background: 'rgba(0,0,0,.15)' }} />
        <R at={2}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Icon name="person" size={46} color={C.accent} /><span className="kicker" style={{ color: C.accent, opacity: 1 }}>Manual work</span></div>
          <div className="disp" style={{ fontSize: 44, fontWeight: 600, marginTop: 12 }}>Data moved by hand</div>
          <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr', borderTop: `3px solid ${C.ink}`, paddingTop: 14, marginTop: 34 }}>
            <div className="hero" style={{ fontSize: 96 }}>4+</div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 600 }}>manual steps, every week and month</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                {steps.map((d) => <div key={d} style={{ display: 'flex', gap: 10, fontSize: 21, opacity: .7 }}><span style={{ color: C.accent }}>—</span><span>{d}</span></div>)}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 30, marginTop: 30 }}>
            {manual.map(([n, t, d]) => (
              <div key={t} style={{ borderTop: `3px solid ${C.ink}`, paddingTop: 14 }}>
                <div className="hero" style={{ fontSize: 72, color: n === '0' ? C.accent : C.ink }}>{n}</div>
                <div style={{ fontSize: 24, fontWeight: 600, marginTop: 6, lineHeight: 1.25 }}>{t}</div>
                <div style={{ fontSize: 20, opacity: .65, marginTop: 6 }}>{d}</div>
              </div>
            ))}
          </div>
        </R>
      </div>
    </Frame>
  )
}
