import React, { useState } from 'react'
import { Frame, R, RG, Icon, SvgIcon, useStep, useTip, fmt, money } from '../engine/core.jsx'
import { F, facts, C, ENTITY } from '../data/index.js'

// ---------- configs: bars ----------
export function Configs({ s }) {
  const { on, off, el } = useTip()
  const W = 1000, max = 600, x = (v) => (v / max) * W
  return (
    <Frame s={s} theme="light" window="Year-one cost, USD · 10 report users" sources={['research', 'pbiRate']}>
      <div style={{ position: 'relative' }}>
        <svg width="1696" height="600" viewBox="0 0 1696 600">
          <g transform="translate(520,30)">
            {[0, 100, 200, 300, 400, 500, 600].map((t) => (
              <g key={t}><line x1={x(t)} x2={x(t)} y1="0" y2="500" stroke={C.ink} strokeOpacity=".08" />
                <text x={x(t)} y="534" fontSize="20" textAnchor="middle" className="t-mono" opacity=".5">${t}</text></g>
            ))}
            {facts.configs.map((c, k) => {
              const y = 20 + k * 120, pbi = c.licenses > 0
              const col = pbi ? ENTITY.powerbi : ENTITY.looker
              return (
                <g key={c.id} className="hit" onMouseEnter={on(520 + Math.max(x(c.total), 8), 30 + y, <span><b>{c.label}</b><br />usage ${c.usage} · connector ${c.connector} · licences ${c.licenses}</span>)} onMouseLeave={off}>
                  <text x="-30" y={y + 46} textAnchor="end" fontSize="30" fontWeight="600" className="t-disp">{c.label}</text>
                  <rect x="0" y={y + 14} width={Math.max(x(c.total), 6)} height="46" fill={col} rx="2" />
                  <text x={Math.max(x(c.total), 6) + 22} y={y + 48} fontSize="34" className="t-disp" fontWeight="600">{money(c.total)}</text>
                </g>
              )
            })}
          </g>
        </svg>
        {el}
        <div className="mono" style={{ display: 'flex', gap: 34, fontSize: 22, marginTop: 6 }}>
          <span><span style={{ color: ENTITY.powerbi }}>■</span> with Power BI ({F.pbiUsers.label} users × {F.pbiRate.label} a year)</span>
          <span><span style={{ color: ENTITY.looker }}>■</span> with Looker Studio (free)</span>
        </div>
      </div>
    </Frame>
  )
}

// ---------- slider: cost vs users ----------
export function Slider({ s }) {
  const [u, setU] = useState(F.pbiUsers.value)
  const rate = F.pbiRate.value
  const W = 1000, H = 540, maxU = 40, maxC = 2100
  const x = (v) => (v / maxU) * W, y = (v) => H - (v / maxC) * H
  return (
    <Frame s={s} theme="dark" window="Power BI Pro, nonprofit rate, per year" sources={['pbiRate', 'research']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 520px', gap: 70, height: '100%', alignItems: 'center' }}>
        <div>
          <svg width="1120" height="640" viewBox="-80 -20 1120 640" style={{ overflow: 'visible' }}>
            {[0, 500, 1000, 1500, 2000].map((t) => (
              <g key={t}><line x1="0" x2={W} y1={y(t)} y2={y(t)} stroke="#fff" strokeOpacity=".08" />
                <text x="-18" y={y(t) + 7} textAnchor="end" fontSize="20" className="t-mono" fill="#fff" opacity=".5">${fmt(t)}</text></g>
            ))}
            {[0, 10, 20, 30, 40].map((t) => <text key={t} x={x(t)} y={H + 36} textAnchor="middle" fontSize="20" className="t-mono" fill="#fff" opacity=".5">{t}</text>)}
            <text x={W} y={H + 70} textAnchor="end" fontSize="20" className="t-mono" fill="#fff" opacity=".5">report users →</text>
            <line x1="0" y1={y(0)} x2={x(maxU)} y2={y(maxU * rate)} stroke={ENTITY.powerbi} strokeWidth="4" />
            <line x1="0" y1={y(0) - 2} x2={W} y2={y(0) - 2} stroke={ENTITY.looker} strokeWidth="5" />
            <text x={W - 6} y={y(0) - 18} textAnchor="end" fontSize="24" fill={ENTITY.looker} fontWeight="600">Looker Studio · $0</text>
            <text x={x(36)} y={y(36 * rate) - 24} textAnchor="end" fontSize="24" fill={ENTITY.powerbi} fontWeight="600">Power BI</text>
            <line x1={x(u)} x2={x(u)} y1={y(u * rate)} y2={H} stroke="#fff" strokeOpacity=".35" strokeDasharray="4 6" />
            <circle cx={x(u)} cy={y(u * rate)} r="13" fill={ENTITY.powerbi} stroke="#121212" strokeWidth="4" />
            {[10, 25].map((m) => <g key={m}><circle cx={x(m)} cy={y(m * rate)} r="6" fill="#fff" opacity=".7" /><text x={x(m) + 16} y={y(m * rate) + 34} fontSize="20" fill="#fff" opacity=".6" className="t-mono">{m} users · {money(Math.round(m * rate))}</text></g>)}
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="kicker">Report users</div>
          <div className="hero" style={{ fontSize: 120, marginTop: 10 }}>{u}</div>
          <input className="slider" type="range" min="1" max={maxU} value={u} onChange={(e) => setU(+e.target.value)} style={{ marginTop: 26 }} />
          <div className="kicker" style={{ marginTop: 56 }}>Power BI per year</div>
          <div className="hero" style={{ fontSize: 120, color: ENTITY.powerbi, marginTop: 10 }}>{money(Math.round(u * rate))}</div>
          <div className="mono" style={{ fontSize: 22, opacity: .6, marginTop: 16 }}>{u} × {F.pbiRate.label} · Looker Studio $0</div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- native: two-lane flow ----------
export function Native({ s }) {
  const lane = (y, title, color, hops) => (
    <g>
      <text x="0" y={y - 30} fontSize="22" className="t-mono" opacity=".6">{title}</text>
      {['Google Analytics', 'Google Ads'].map((n, k) => (
        <g key={n}>
          <rect x="0" y={y + k * 100} width="300" height="74" rx="6" fill="#fbf8f3" stroke="rgba(0,0,0,.15)" />
          <text x="26" y={y + k * 100 + 47} fontSize="26">{n}</text>
          {hops[k] ? (
            <g>
              <line x1="300" y1={y + k * 100 + 37} x2="560" y2={y + k * 100 + 37} stroke={C.ink} strokeWidth="2" />
              <rect x="560" y={y + k * 100 + 4} width="380" height="66" rx="33" fill="none" stroke={C.accent} strokeWidth="2.5" strokeDasharray="7 6" />
              <text x="750" y={y + k * 100 + 46} textAnchor="middle" fontSize="24" fill={C.accent} fontWeight="600">+ {hops[k]}</text>
              <line x1="940" y1={y + k * 100 + 37} x2="1220" y2={y + 87} stroke={C.ink} strokeWidth="2" />
            </g>
          ) : <line x1="300" y1={y + k * 100 + 37} x2="1220" y2={y + 87} stroke={color} strokeWidth="3" />}
        </g>
      ))}
      <rect x="1220" y={y + 30} width="420" height="114" rx="8" fill={color} />
      <text x="1430" y={y + 100} textAnchor="middle" fontSize="36" fill="#fff" fontWeight="600" className="t-disp">{title.split(' ')[0] === 'BIGQUERY' ? 'BigQuery' : 'Azure'}</text>
    </g>
  )
  return (
    <Frame s={s} theme="light" window="Connectors as of Oct 2026" sources={['research']}>
      <svg width="1696" height="620" viewBox="0 -10 1696 620">
        {lane(50, 'BIGQUERY · Google’s own transfer tools', ENTITY.bigquery, [null, null])}
        {lane(370, 'AZURE · extra services in between', ENTITY.azure, ['Databricks', 'Data Factory'])}
      </svg>
    </Frame>
  )
}

// ---------- free tier: step price chart ----------
export function FreeTier({ s }) {
  const { on, off, el } = useTip()
  const W = 940, H = 500, maxT = 4, maxC = 20
  const x = (v) => (v / maxT) * W, y = (v) => H - (v / maxC) * H
  const cost = (t) => Math.max(0, t - 1) * F.bqQueryOver.value
  return (
    <Frame s={s} theme="light" window="BigQuery on-demand pricing, monthly · Google states limits in binary units (10 GiB ≈ 10.7 GB, 1 TiB ≈ 1.1 TB)" sources={['bqPricing']}>
      <div style={{ display: 'grid', gridTemplateColumns: '520px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, justifyContent: 'center' }}>
          {[[F.bqFreeStorage.label, 'of storage free each month', 'db'], [F.bqFreeQuery.label, 'of queries free each month', 'search'], [F.bqQueryOver.label, 'per TB of queries beyond that', 'dollar']].map(([n, l, i], k) => (
            <div key={k} style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              <Icon name={i} size={48} color={k === 2 ? C.accent : ENTITY.bigquery} />
              <div><div className="hero" style={{ fontSize: 100, color: k === 2 ? C.accent : C.ink }}>{n}</div><div style={{ fontSize: 24, opacity: .7, marginTop: 6 }}>{l}</div></div>
            </div>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <svg width="1060" height="640" viewBox="-90 -30 1060 640" style={{ overflow: 'visible' }}>
            <rect x="0" y="0" width={x(1)} height={H} fill={ENTITY.bigquery} opacity=".1" />
            <text x={x(.5)} y="40" textAnchor="middle" fontSize="22" fill={ENTITY.bigquery} fontWeight="600">FREE</text>
            <text x={x(.5)} y="70" textAnchor="middle" fontSize="20" fill={ENTITY.bigquery} className="t-mono">HHC today</text>
            {[0, 5, 10, 15, 20].map((t) => <g key={t}><line x1="0" x2={W} y1={y(t)} y2={y(t)} stroke={C.ink} strokeOpacity=".08" /><text x="-16" y={y(t) + 7} textAnchor="end" fontSize="20" className="t-mono" opacity=".5">${t}</text></g>)}
            {[0, 1, 2, 3, 4].map((t) => <text key={t} x={x(t)} y={H + 36} textAnchor="middle" fontSize="20" className="t-mono" opacity=".5">{t} TB</text>)}
            <polyline points={`0,${y(0)} ${x(1)},${y(0)} ${x(4)},${y(cost(4))}`} fill="none" stroke={C.accent} strokeWidth="4" />
            {[1, 2, 3, 4].map((t) => <circle key={t} cx={x(t)} cy={y(cost(t))} r="9" fill={C.accent} className="hit" onMouseEnter={on(x(t) + 90, y(cost(t)) + 30, <span><b>{t} TB</b> queried / month → <b>{money(cost(t))}</b></span>)} onMouseLeave={off} />)}
            <text x={W} y={H + 74} textAnchor="end" fontSize="20" className="t-mono" opacity=".5">data queried per month →</text>
            <text x={x(2.6)} y={y(cost(2.6)) + 56} textAnchor="start" fontSize="22" fill={C.accent}>+$6.25 per extra TB</text>
          </svg>
          {el}
        </div>
      </div>
    </Frame>
  )
}

// ---------- why pay for Power BI: the case ----------
export function WhyPBI({ s }) {
  const rows = [
    { i: 'flag', t: 'It is what HHC asked for', d: 'Named as the reporting layer at kickoff and in the project brief.', vs: 'Looker Studio: kept as the free fallback' },
    { i: 'layers', t: 'One model covers every site', d: `A shared data model lets one page filter by site: ${F.lookerPages.value} pages become ${F.pbiPages.value}.`, vs: 'Looker Studio today: one copy of the report per site' },
    { i: 'mail', t: 'Runs inside Microsoft 365', d: 'HHC already pays for 365; Power Automate can email reports to leaders.', vs: 'Looker Studio: a separate Google account to manage' },
    { i: 'zap', t: 'Faster for leadership', d: 'Dashboard speed was HHC’s first priority; staff call today’s setup slow.', vs: 'Looker Studio: the V&A’s dashboards timed out' },
  ]
  return (
    <Frame s={s} theme="dark" window="Year-one cost · 10 Power BI Pro users" sources={['meetings', 'pbiRate', 'caseStudies', 'computed']}>
      <div style={{ display: 'grid', gridTemplateColumns: '560px 1fr', gap: 90, height: '100%', alignItems: 'center' }}>
        <div>
          <div className="kicker">The price</div>
          <div className="hero" style={{ fontSize: 190, color: ENTITY.powerbi, marginTop: 16 }}>{F.pbiYear1.label}</div>
          <div style={{ fontSize: 28, marginTop: 14 }}>a year for <b>{F.pbiUsers.label} users</b></div>
          <div className="mono" style={{ fontSize: 20, opacity: .6, marginTop: 8 }}>{F.pbiRate.label} per user a year ($4.20 a month)</div>
          <div style={{ marginTop: 56 }}>
            <div style={{ position: 'relative', height: 30, background: 'rgba(255,255,255,.12)', borderRadius: 3 }}>
              <div style={{ position: 'absolute', left: 0, top: -8, bottom: -8, width: 4, background: ENTITY.powerbi }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 22 }}>
              <span style={{ color: ENTITY.powerbi }}>▲ Power BI: {F.pbiShareOpex.label}</span>
              <span className="muted">HHC operating budget {F.hhcOpex.label}</span>
            </div>
          </div>
        </div>
        <div>
          <div className="kicker">What it buys that the free option doesn’t</div>
          <div style={{ marginTop: 10 }}>
            {rows.map((r, k) => (
              <R at={k + 1} key={k} style={{ display: 'grid', gridTemplateColumns: '76px 1fr', gap: 10, padding: '16px 0', borderTop: '1px solid rgba(255,255,255,.14)' }}>
                <Icon name={r.i} size={44} color={ENTITY.powerbi} />
                <div>
                  <div className="disp" style={{ fontSize: 32, fontWeight: 600 }}>{r.t}</div>
                  <div style={{ fontSize: 23, opacity: .82, marginTop: 4 }}>{r.d}</div>
                  <div className="mono" style={{ fontSize: 20, opacity: .5, marginTop: 4 }}>{r.vs}</div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- Looker alternative: toggle ----------
export function LookerAlt({ s }) {
  const [opt, setOpt] = useState('pbi')
  const rows = [
    ['Year-one cost', F.pbiYear1.label, '$0'],
    ['Dashboard speed', 'Faster', 'Slower on large pages'],
    ['Staff familiarity', 'New tool', 'Already used'],
    ['Accounts to manage', 'Google + Microsoft', 'Google only'],
    ['Connector to BigQuery', 'Built-in, free', 'Native, free'],
  ]
  const pbi = opt === 'pbi'
  const col = pbi ? ENTITY.powerbi : ENTITY.looker
  return (
    <Frame s={s} theme="light" window="Both read the same BigQuery tables" sources={['research', 'pbiRate']}>
      <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
        <span className="mono" style={{ fontSize: 22, opacity: .6 }}>BigQuery +</span>
        <div className="seg">
          <button className={pbi ? 'on' : ''} onClick={() => setOpt('pbi')}>Power BI</button>
          <button className={!pbi ? 'on' : ''} onClick={() => setOpt('looker')}>Looker Studio</button>
        </div>
      </div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 60 }}>
        {rows.map(([k, a, b], i) => {
          const v = pbi ? a : b, good = pbi ? [false, true, false, false, true][i] : [true, false, true, true, true][i]
          return (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderTop: '1px solid rgba(0,0,0,.14)' }}>
              <span style={{ fontSize: 26, opacity: .7 }}>{k}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className="disp" style={{ fontSize: 32, fontWeight: 600, color: good ? col : C.ink }}>{v}</span>
                <Icon name={good ? 'check' : 'alert'} size={30} color={good ? col : C.grey} />
              </span>
            </div>
          )
        })}
        <div style={{ padding: '24px 0', borderTop: '1px solid rgba(0,0,0,.14)', display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 22, height: 22, background: col, borderRadius: 3 }} />
          <span style={{ fontSize: 26 }}>{pbi ? 'Leading option' : 'All-Google alternative'}</span>
        </div>
      </div>
    </Frame>
  )
}

// ---------- search: tool × warehouse matrix ----------
export function Search({ s }) {
  const tools = ['Power BI', 'Looker Studio']
  const whs = [['Azure / SQL Server', 'azure'], ['BigQuery', 'bigquery']]
  const cell = {
    'Power BI|azure': ['Natural History Museum', 'British Museum'],
    'Looker Studio|bigquery': ['Victoria and Albert Museum'],
    'Power BI|bigquery': null,
  }
  return (
    <Frame s={s} theme="light" window="Published museum, nonprofit and university cases" sources={['caseStudies']}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px repeat(2, 1fr)', gap: 14, marginTop: 10 }}>
        <div />
        {whs.map(([w, id]) => <div key={id} className="disp" style={{ fontSize: 30, fontWeight: 600, padding: '0 6px 10px', borderBottom: `4px solid ${ENTITY[id]}` }}>{w}</div>)}
        {tools.map((t) => (
          <React.Fragment key={t}>
            <div className="disp" style={{ fontSize: 32, fontWeight: 600, alignSelf: 'center' }}>{t}</div>
            {whs.map(([, id]) => {
              const k = `${t}|${id}`, v = cell[k], gap = k === 'Power BI|bigquery'
              return (
                <div key={id} style={{ height: 230, borderRadius: 6, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'center',
                  background: gap ? 'none' : v ? '#fbf8f3' : 'rgba(0,0,0,.03)', border: gap ? `3px dashed ${C.accent}` : '1px solid rgba(0,0,0,.08)' }}>
                  {gap ? <>
                    <div className="hero" style={{ fontSize: 80, color: C.accent }}>0</div>
                    <div style={{ fontSize: 24, color: C.accent, fontWeight: 600, marginTop: 8 }}>published cases · our prototype</div>
                  </> : v ? v.map((n) => <div key={n} style={{ fontSize: 26, display: 'flex', gap: 12, alignItems: 'center', marginTop: 6 }}><Icon name="building" size={28} color={ENTITY[id]} />{n}</div>)
                    : <div className="mono" style={{ fontSize: 20, opacity: .4 }}>—</div>}
                </div>
              )
            })}
          </React.Fragment>
        ))}
      </div>
    </Frame>
  )
}

// ---------- limits: proven halves ----------
export function Limits({ s }) {
  return (
    <Frame s={s} theme="dark" window="Research limits" sources={['peers', 'caseStudies']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
        <svg width="800" height="520" viewBox="0 0 800 520">
          <circle cx="290" cy="260" r="220" fill="none" stroke={ENTITY.bigquery} strokeWidth="4" />
          <circle cx="510" cy="260" r="220" fill="none" stroke={ENTITY.powerbi} strokeWidth="4" />
          <text x="170" y="250" textAnchor="middle" fontSize="30" fill="#f1ece4" fontWeight="600" className="t-disp">BigQuery</text>
          <text x="170" y="288" textAnchor="middle" fontSize="20" fill="#f1ece4" opacity=".6" className="t-mono">V&amp;A, The Met</text>
          <text x="630" y="250" textAnchor="middle" fontSize="30" fill="#f1ece4" fontWeight="600" className="t-disp">Power BI</text>
          <text x="630" y="288" textAnchor="middle" fontSize="20" fill="#f1ece4" opacity=".6" className="t-mono">NHM,</text>
          <text x="630" y="314" textAnchor="middle" fontSize="20" fill="#f1ece4" opacity=".6" className="t-mono">British Museum</text>
          <RG at={2}><path d="M400 76 A220 220 0 0 1 400 444 A220 220 0 0 1 400 76" fill={C.accent} opacity=".9" />
            <text x="400" y="252" textAnchor="middle" fontSize="24" fill="#fff" fontWeight="600">tested</text>
            <text x="400" y="284" textAnchor="middle" fontSize="24" fill="#fff" fontWeight="600">by us</text></RG>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <R at={1} style={{ display: 'flex', gap: 24 }}><Icon name="mail" size={50} color={C.accentSoft} />
            <div><div className="disp" style={{ fontSize: 36, fontWeight: 600 }}>Not every peer replied</div><div style={{ fontSize: 25, opacity: .72, marginTop: 10 }}>We combined {F.peersResponded.label} interview with published case studies.</div></div></R>
          <R at={2} style={{ display: 'flex', gap: 24 }}><Icon name="layers" size={50} color={C.accentSoft} />
            <div><div className="disp" style={{ fontSize: 36, fontWeight: 600 }}>No exact precedent</div><div style={{ fontSize: 25, opacity: .72, marginTop: 10 }}>So we built BigQuery + Power BI ourselves and ran it on HHC's data.</div></div></R>
        </div>
      </div>
    </Frame>
  )
}
