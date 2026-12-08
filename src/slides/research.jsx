import React, { useState } from 'react'
import { Frame, R, RG, Icon, useStep, useTip, fmt } from '../engine/core.jsx'
import { F, facts, C, ENTITY } from '../data/index.js'
import { MuseumMap } from '../components/maps.jsx'

// ---------- approach: Gantt ----------
export function Approach({ s }) {
  const d0 = new Date('2026-09-01'), d1 = new Date('2026-12-01')
  const W = 1300, x = (d) => ((new Date(d) - d0) / (d1 - d0)) * W
  const months = [['2026-09-01', 'SEP'], ['2026-10-01', 'OCT'], ['2026-11-01', 'NOV'], ['2026-12-01', 'DEC']]
  const ic = ['search', 'db', 'building', 'layers']
  return (
    <Frame s={s} theme="light" window="Sep 15 – Nov 25, 2026" sources={['gantt']}>
      <svg width="1696" height="640" viewBox="0 0 1696 640">
        <g transform="translate(380,30)">
          {months.map(([d, l]) => (
            <g key={l}><line x1={x(d)} x2={x(d)} y1="0" y2="540" stroke={C.ink} strokeOpacity=".12" />
              <text x={x(d) + 10} y="22" fontSize="20" className="t-mono" opacity=".55">{l}</text></g>
          ))}
        </g>
        {facts.projectPhases.map((p, k) => {
          const y = 90 + k * 128
          return (
            <RG at={k + 1} key={p.n}>
              <foreignObject x="0" y={y - 6} width="360" height="110">
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <Icon name={ic[k]} size={38} color={k === 3 ? C.accent : C.ink} />
                  <div><div className="disp" style={{ fontSize: 32, fontWeight: 600 }}>{p.name}</div>
                    <div className="mono" style={{ fontSize: 20, opacity: .6, marginTop: 4 }}>{p.dates}</div></div>
                </div>
              </foreignObject>
              <rect x={380 + x(p.start)} y={y} width={x(p.end) - x(p.start)} height="44" rx="3" fill={k === 3 ? C.accent : C.ink} opacity={k === 2 ? .55 : 1} />
              <text x={380 + x(p.start)} y={y + 82} fontSize="22" opacity=".75">{p.out}</text>
            </RG>
          )
        })}
      </svg>
    </Frame>
  )
}

// ---------- platforms: price ruler (range chart) ----------
export function Platforms({ s }) {
  const step = useStep()
  const { on, off, el } = useTip()
  const W = 1150, max = 2500, x = (v) => (v / max) * W
  const ticks = [0, 500, 1000, 1500, 2000, 2500]
  return (
    <Frame s={s} theme="light" window="Estimated year-one platform cost, USD" sources={['research', 'bqPricing', 'azureGrant']}>
      <div style={{ position: 'relative' }}>
        <svg width="1696" height="640" viewBox="0 0 1696 640">
          <g transform="translate(330,20)">
            {ticks.map((t) => (
              <g key={t}><line x1={x(t)} x2={x(t)} y1="0" y2="540" stroke={C.ink} strokeOpacity=".1" />
                <text x={x(t)} y="574" textAnchor="middle" fontSize="20" className="t-mono" opacity=".55">${fmt(t)}</text></g>
            ))}
            {facts.platforms.map((p, k) => {
              const y = 40 + k * 104, sl = p.status === 'Shortlisted'
              const col = ENTITY[p.id], dim = step >= 1 && !sl
              const w = Math.max(x(p.high) - x(p.low), 0)
              return (
                <g key={p.id} opacity={dim ? .35 : 1} style={{ transition: 'opacity .4s' }} className="hit"
                  onMouseEnter={on(330 + x(p.high) + 10, 20 + y + 10, <span><b>{p.name}</b> · {p.costLabel}<br />{p.note}</span>)} onMouseLeave={off}>
                  <text x="-30" y={y + 32} textAnchor="end" fontSize="32" fontWeight="600" className="t-disp">{p.short}</text>
                  <line x1="0" x2={W} y1={y + 22} y2={y + 22} stroke={C.ink} strokeOpacity=".08" strokeWidth="2" />
                  {w > 0 && <rect x={x(p.low)} y={y + 8} width={w} height="28" rx="14" fill={col} opacity=".9" />}
                  <circle cx={x(p.low)} cy={y + 22} r="14" fill={col} />
                  {w > 0 && <circle cx={x(p.high)} cy={y + 22} r="14" fill={col} />}
                  <text x={x(p.high) + 30} y={y + 32} fontSize="28" className="t-mono" fontWeight="500">{p.costLabel}</text>
                </g>
              )
            })}
          </g>
        </svg>
        {el}
      </div>
    </Frame>
  )
}

// ---------- fit matrix ----------
export function Fit({ s }) {
  const m = facts.fitMatrix
  const [hl, setHl] = useState(null)
  const lvl = (v) => m.score[v]
  const Dot = ({ v }) => {
    const l = lvl(v)
    return (
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="none" stroke={C.ink} strokeOpacity={l === 0 ? .3 : .9} strokeWidth="2.5" />
        {l === 2 && <circle cx="20" cy="20" r="16" fill={C.ink} />}
        {l === 1 && <path d="M20 4 A16 16 0 0 1 20 36 Z" fill={C.ink} />}
      </svg>
    )
  }
  const cols = facts.platforms
  return (
    <Frame s={s} theme="light" window="Team assessment, Oct 2026 · hover a column" sources={['research']}>
      <div style={{ display: 'grid', gridTemplateColumns: `440px repeat(${cols.length}, 1fr)`, alignItems: 'stretch', fontSize: 25 }}>
        <div />
        {cols.map((p) => (
          <div key={p.id} onMouseEnter={() => setHl(p.id)} onMouseLeave={() => setHl(null)} className="hit"
            style={{ textAlign: 'center', padding: '14px 0 22px', borderBottom: `4px solid ${p.status === 'Shortlisted' ? ENTITY[p.id] : 'transparent'}` }}>
            <div className="disp" style={{ fontSize: 30, fontWeight: 600 }}>{p.short}</div>
          </div>
        ))}
        {m.criteria.map((c, r) => (
          <React.Fragment key={c}>
            <div style={{ padding: '20px 0', borderTop: '1px solid rgba(0,0,0,.12)', fontSize: 27, display: 'flex', alignItems: 'center' }}>{c}</div>
            {cols.map((p) => {
              const v = m.rows[p.id][r]
              return (
                <div key={p.id} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '12px 0', borderTop: '1px solid rgba(0,0,0,.12)', background: hl === p.id ? 'rgba(0,0,0,.05)' : p.status === 'Shortlisted' ? 'rgba(0,0,0,.025)' : 'none', transition: 'background .2s' }}>
                  <Dot v={v} />
                  <span className="mono" style={{ position: 'absolute', bottom: 0, fontSize: 20, opacity: hl === p.id ? .8 : 0, transition: 'opacity .2s' }}>{v}</span>
                </div>
              )
            })}
          </React.Fragment>
        ))}
        <div style={{ padding: '20px 0', borderTop: `2px solid ${C.ink}`, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>Fit score <span className="mono" style={{ fontSize: 20, opacity: .55, fontWeight: 400 }}>/ 10</span></div>
        {cols.map((p) => {
          const sc = m.rows[p.id].reduce((a, v) => a + lvl(v), 0)
          return <div key={p.id} className="hero" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, padding: '14px 0', borderTop: `2px solid ${C.ink}`, color: p.status === 'Shortlisted' ? ENTITY[p.id] : C.grey }}>{sc}</div>
        })}
      </div>
      <div className="mono" style={{ display: 'flex', gap: 34, fontSize: 20, opacity: .65, marginTop: 18, alignItems: 'center' }}>
        <span>●  strong (2)</span><span>◐  partial (1)</span><span>○  none (0)</span>
      </div>
    </Frame>
  )
}

// ---------- set aside ----------
export function SetAside({ s }) {
  const ps = facts.platforms.filter((p) => p.status !== 'Shortlisted')
  const icons = { postgres: 'key', aws: 'layers', snowflake: 'dollar' }
  const tags = { postgres: 'More to manage', aws: 'More complexity', snowflake: 'More cost' }
  return (
    <Frame s={s} theme="dark" window="Year-one estimates" sources={['research']}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 40, height: '100%', paddingBottom: 50 }}>
        {ps.map((p, k) => (
          <R at={k + 1} key={p.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Icon name={icons[p.id]} size={60} color={C.accentSoft} />
              <span className="chip" style={{ opacity: .7 }}>set aside</span>
            </div>
            <div className="kicker" style={{ marginTop: 56 }}>{tags[p.id]}</div>
            <h3 style={{ fontSize: 50, marginTop: 10 }}>{p.short}</h3>
            <p style={{ fontSize: 27 }}>{p.reason}.</p>
            <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px solid rgba(255,255,255,.14)' }}>
              <span className="hero" style={{ fontSize: 60 }}>{p.costLabel}</span>
              <span className="mono" style={{ fontSize: 20, opacity: .6, marginLeft: 16 }}>/ yr one</span>
            </div>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- museum case studies: full map, each museum's card beside it with a pointer ----------
const CARD_W = 400, CARD_H = 208
const CARD_AT = { nhm: [1076, 16], bm: [1076, 246], va: [1076, 476], met: [620, 522] } // card left, top on the map
const POINT_AT = Object.fromEntries(Object.entries(CARD_AT).map(([id, [x, y]]) => [id, id === 'met' ? [x + 80, y] : [x + CARD_W, y + CARD_H / 2]]))
export function Museums({ s }) {
  const sc = (st) => (st === 'azure' ? ENTITY.azure : st === 'bigquery' ? ENTITY.bigquery : C.grey)
  return (
    <Frame s={s} theme="light" headClass="sm" window="Published case studies" sources={['caseStudies']} bodyStyle={{ marginTop: 24 }}>
      <div style={{ position: 'relative' }}>
        <MuseumMap w={1696} h={736} pointers={POINT_AT} />
        <div style={{ position: 'absolute', left: 24, top: 18, display: 'flex', gap: 28, fontSize: 22 }} className="mono">
          <span><span style={{ color: ENTITY.azure }}>●</span> Azure</span>
          <span><span style={{ color: ENTITY.bigquery }}>●</span> BigQuery</span>
        </div>
        {facts.caseStudies.map((c) => (
          <div key={c.id} className="card" style={{ position: 'absolute', left: CARD_AT[c.id][0], top: CARD_AT[c.id][1], width: CARD_W, height: CARD_H, padding: '18px 22px', borderLeft: `6px solid ${sc(c.stack)}`, boxShadow: '0 6px 24px rgba(0,0,0,.07)' }}>
            <div className="kicker">{c.city}</div>
            <h3 style={{ fontSize: 26, marginTop: 4, whiteSpace: 'nowrap' }}>{c.name}</h3>
            <div className="mono" style={{ fontSize: 21, marginTop: 6, color: sc(c.stack) }}>{c.platform}</div>
            <p style={{ fontSize: 23, lineHeight: 1.3, marginTop: 6 }}>{c.note}{c.budgetM ? `; budget ~$${c.budgetM}M` : ''}</p>
          </div>
        ))}
      </div>
    </Frame>
  )
}

// ---------- budgets: proportional squares ----------
export function Budgets({ s }) {
  const b = facts.budgets
  const k = 470 / Math.sqrt(130)
  const col = (st) => (st === 'hhc' ? C.accent : st === 'azure' ? ENTITY.azure : st === 'bigquery' ? ENTITY.bigquery : C.grey)
  return (
    <Frame s={s} theme="light" window="Annual budget or revenue, USD millions (approx.)" sources={['caseStudies']}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 64, height: '100%', paddingBottom: 40 }}>
        {b.map((x) => {
          const side = Math.sqrt(x.valueM) * k
          return (
            <div key={x.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div className="hero" style={{ fontSize: x.id === 'hhc' || x.id === 'va' ? 72 : 56, color: col(x.stack), marginBottom: 14 }}>~${x.valueM}M</div>
              <div style={{ width: side, height: side, background: col(x.stack), opacity: x.id === 'hhc' ? 1 : .85, outline: x.id === 'va' ? `4px solid ${C.ink}` : 'none', outlineOffset: 6 }} />
              <div style={{ fontSize: 24, fontWeight: 600, marginTop: 20, maxWidth: Math.max(side, 230) }}>{x.label}</div>
              <div className="mono" style={{ fontSize: 20, opacity: .6, marginTop: 4 }}>{x.stack === 'hhc' ? 'our client' : x.stack === 'azure' ? 'Azure + Power BI' : x.stack === 'bigquery' ? 'BigQuery + Looker' : 'Snowflake + Power BI'}</div>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

// ---------- peers: dot grid + peer interview (respondent kept anonymous) ----------
export function Peers({ s }) {
  const ps = facts.peers
  return (
    <Frame s={s} theme="dark" window="Outreach Sep – Nov 2026" sources={['peers', 'aamp']}>
      <div style={{ display: 'grid', gridTemplateColumns: '660px 1fr', gap: 90, height: '100%' }}>
        <div>
          <div className="kicker">Peer museums contacted</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 30 }}>
            {ps.map((p) => (
              <div key={p.id} style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
                <span style={{ width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.accentSoft}`, background: p.responded ? C.accentSoft : 'none', flex: 'none' }} />
                <div><div style={{ fontSize: 26, fontWeight: p.responded ? 600 : 400, opacity: p.responded ? 1 : .7 }}>{p.name}</div>
                  <div className="mono" style={{ fontSize: 20, opacity: .5 }}>{p.city} · {p.group}</div></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 34, fontSize: 26 }}><span className="hero" style={{ fontSize: 60, color: C.accentSoft }}>{F.peersResponded.label}</span> <span className="muted">of {F.peersContacted.label} replied in time</span></div>
        </div>
        <R at={1} style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="kicker">The peer museum that replied</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 30 }}>
            {[[F.aampStaff.label, 'staff for entire museum'], [F.aampTechCost.label, 'per year on all systems'], ['0', 'IT department'], ['0', 'data warehouse']].map(([n, l]) => (
              <div key={l} className="card" style={{ padding: 30 }}>
                <div className="hero" style={{ fontSize: 76 }}>{n}</div>
                <div style={{ fontSize: 24, opacity: .7, marginTop: 10 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 28, marginTop: 34 }}>
            <Icon name="sheet" size={40} color={C.accentSoft} /> Reports are still compiled by hand.
          </div>
        </R>
      </div>
    </Frame>
  )
}

// ---------- no single best ----------
export function NoBest({ s }) {
  const pts = [
    { i: 'building', t: 'Both work in museums', d: 'Azure: NHM and British Museum. BigQuery: V&A, plus The Met’s open data.' },
    { i: 'dollar', t: 'Both cost $0 in year one', d: 'BigQuery free tier; Azure within the nonprofit credit.' },
    { i: 'sheet', t: 'A peer our size still reports by hand', d: 'So an automated pipeline puts HHC ahead.' },
  ]
  return (
    <Frame s={s} theme="light" window="Research summary" sources={['research', 'caseStudies', 'peers']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 0, height: '100%', alignItems: 'start', paddingTop: 30 }}>
        {pts.map((p, k) => (
          <R at={k + 1} key={k} style={{ padding: '0 50px', borderLeft: k ? '1px solid rgba(0,0,0,.15)' : 'none', paddingLeft: k ? 50 : 0 }}>
            <Icon name={p.i} size={56} color={C.accent} />
            <div className="disp" style={{ fontSize: 42, fontWeight: 600, marginTop: 36, lineHeight: 1.12 }}>{p.t}</div>
            <div style={{ fontSize: 26, marginTop: 18, opacity: .72 }}>{p.d}</div>
          </R>
        ))}
      </div>
      <R at={3} style={{ position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', alignItems: 'center', gap: 22 }}>
        <span style={{ width: 70, height: 3, background: C.accent }} />
        <span className="disp" style={{ fontSize: 40, fontWeight: 600 }}>The decision comes down to fit with HHC's tools and team.</span>
      </R>
    </Frame>
  )
}
