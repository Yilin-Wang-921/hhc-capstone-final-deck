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
    <Frame s={s} theme="light" sources={[]} window="30-minute slot · appendix untimed">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', marginTop: 10 }}>
        {rows.map((r, k) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 380px 140px', alignItems: 'center', padding: '22px 0', borderTop: `1px solid rgba(0,0,0,.14)`, ...(k === rows.length - 1 ? { borderBottom: '1px solid rgba(0,0,0,.14)' } : {}) }}>
            <span className="mono" style={{ fontSize: 26, color: C.accent }}>{r.n}</span>
            <span><span className="disp" style={{ fontSize: 38, fontWeight: 600 }}>{r.title}</span><span style={{ fontSize: 24, opacity: .6, marginLeft: 22 }}>{r.subtitle}</span></span>
            <span style={{ fontSize: 26, fontWeight: 500 }}>{P[r.presenter].name}</span>
            <span className="mono" style={{ fontSize: 22, opacity: .6, textAlign: 'right' }}>{fmtMin(secs(r.id))}</span>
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
          <div className="mono" style={{ fontSize: 20, opacity: .55 }}>avg. check-ins per day</div>
        </div>
        <div style={{ position: 'relative', marginTop: -40 }}><SitesMap w={1050} h={700} /></div>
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

// ---------- 9 main question ----------
export function Question({ s }) {
  return (
    <div className="slide crimson" style={{ padding: 0 }}>
      <div style={{ position: 'absolute', inset: 0, opacity: .18 }} className="duo-wrap"><div className="photo duo" style={{ backgroundImage: `url(${img('collections.jpg')})` }} /></div>
      <div style={{ position: 'absolute', left: 112, top: 76 }} className="label"><span className="num">{String(slideNo(s.id)).padStart(2, '0')}</span><span className="bar" /><span>00 · The Challenge · Main question</span></div>
      <div style={{ position: 'absolute', left: 112, right: 112, top: 250 }}>
        <div className="hero" style={{ fontSize: 200, opacity: .35, lineHeight: .6 }}>“</div>
        <h1 className="disp" style={{ fontSize: 86, fontWeight: 600, lineHeight: 1.08, letterSpacing: '-.02em', maxWidth: 1600, textWrap: 'balance' }}>Can HHC get from source systems to dashboards automatically, at low cost, with a small team?</h1>
        <div style={{ display: 'flex', gap: 56, marginTop: 70, fontSize: 28 }}>
          {[['zap', 'Automatic'], ['dollar', 'Low cost'], ['users', 'Runnable by a small team']].map(([i, t]) => (
            <span key={t} style={{ display: 'flex', gap: 14, alignItems: 'center' }}><Icon name={i} size={36} />{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
