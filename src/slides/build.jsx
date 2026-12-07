import React, { useState } from 'react'
import { Frame, R, RG, Icon, SvgIcon, useStep, useTip, fmt } from '../engine/core.jsx'
import { F, facts, C, ENTITY } from '../data/index.js'

// ---------- architecture ----------
export function Architecture({ s }) {
  const src = [['ticket', 'ACME'], ['globe', 'Google Analytics'], ['megaphone', 'Google Ads'], ['cart', 'Shopify'], ['sun', 'Weather'], ['calendar', 'Convention center', 'entered by hand']]
  const layers = [['raw', 'Raw', 'as it arrives'], ['stg', 'Staging', 'cleaned & typed'], ['mart', 'Marts', 'report-ready']]
  return (
    <Frame s={s} theme="dark" window="Prototype architecture, Dec 2026" sources={['buildLog']}>
      <svg width="1696" height="640" viewBox="0 0 1696 640">
        {src.map(([i, n, manual], k) => {
          const y = 4 + k * 102
          return (
            <g key={n}>
              <rect x="1" y={y} width="319" height="84" rx="6" fill={manual ? 'none' : '#1f1f1f'} stroke={manual ? C.accentSoft : 'rgba(255,255,255,.14)'} strokeWidth={manual ? 2 : 1} strokeDasharray={manual ? '8 6' : undefined} />
              <SvgIcon name={i} x={46} y={y + 42} size={34} color={manual ? C.accentSoft : '#f1ece4'} />
              <text x="82" y={manual ? y + 38 : y + 51} fontSize="26" fill="#f1ece4">{n}</text>
              {manual && <text x="82" y={y + 66} fontSize="20" fill={C.accentSoft}>{manual}</text>}
              <path d={`M320 ${y + 42} C 400 ${y + 42}, 400 300, 470 300`} fill="none" stroke={manual ? C.accentSoft : 'rgba(255,255,255,.35)'} strokeWidth="2" strokeDasharray={manual ? '8 6' : undefined} />
            </g>
          )
        })}
        <rect x="470" y="40" width="860" height="520" rx="10" fill="none" stroke={ENTITY.bigquery} strokeWidth="3" />
        <text x="500" y="84" fontSize="22" fill="#8fb0cf" className="t-mono">GOOGLE BIGQUERY</text>
        {layers.map(([id, n, d], k) => (
          <RG at={k + 1} key={id}>
            <rect x={510 + k * 275} y="130" width="240" height="380" rx="6" fill={k === 2 ? ENTITY.bigquery : '#1f1f1f'} stroke="rgba(255,255,255,.14)" />
            <SvgIcon name="layers" x={630 + k * 275} y={250} size={64} color="#f1ece4" />
            <text x={630 + k * 275} y="370" textAnchor="middle" fontSize="36" fill="#fff" fontWeight="600" className="t-disp">{n}</text>
            <text x={630 + k * 275} y="410" textAnchor="middle" fontSize="22" fill="#fff" opacity=".65">{d}</text>
            {k < 2 && <path d={`M${750 + k * 275} 320 l35 0 m-12 -12 l12 12 l-12 12`} stroke="#fff" strokeWidth="2.5" fill="none" />}
          </RG>
        ))}
        <RG at={3}>
          {[['Power BI', ENTITY.powerbi, 170], ['Looker Studio', '#8fb0cf', 350]].map(([n, c, y]) => (
            <g key={n}>
              <path d={`M1330 300 C 1380 300, 1380 ${y + 44}, 1420 ${y + 44}`} fill="none" stroke={c} strokeWidth="3" />
              <rect x="1420" y={y} width="276" height="88" rx="6" fill={c} />
              <SvgIcon name="chart" x={1462} y={y + 44} size={34} color="#121212" />
              <text x="1498" y={y + 54} fontSize="28" fill="#121212" fontWeight="600">{n}</text>
            </g>
          ))}
        </RG>
      </svg>
    </Frame>
  )
}

// ---------- timeline: clickable markers + event cards ----------
export function Timeline({ s }) {
  const t = facts.buildTimeline
  const [pick, setPick] = useState(t.length - 1)
  const d0 = new Date('2026-11-01'), d1 = new Date('2026-11-30'), W = 1640
  const x = (d) => ((new Date(d) - d0) / (d1 - d0)) * W
  const ic = ['db', 'key', 'globe', 'ticket']
  return (
    <Frame s={s} theme="light" window="November 2026 · click a date or card" sources={['buildLog']}>
      <svg width="1696" height="200" viewBox="-28 0 1696 200">
        <line x1="0" x2={W} y1="120" y2="120" stroke={C.ink} strokeWidth="2" />
        {[1, 8, 15, 22, 29].map((d) => { const dd = `2026-11-${String(d).padStart(2, '0')}`; return <g key={d}><line x1={x(dd)} x2={x(dd)} y1="112" y2="128" stroke={C.ink} /><text x={x(dd)} y="162" textAnchor="middle" fontSize="20" className="t-mono" opacity=".5">Nov {d}</text></g> })}
        {t.map((e, k) => {
          const sel = k === pick
          return (
            <g key={e.date} className="hit" onClick={() => setPick(k)}>
              <line x1={x(e.date)} x2={x(e.date)} y1="120" y2="50" stroke={sel ? C.accent : C.ink} strokeOpacity={sel ? 1 : .3} strokeWidth="2" />
              <circle cx={x(e.date)} cy="120" r={sel ? 20 : 14} fill={sel ? C.accent : C.paper} stroke={sel ? C.accent : C.ink} strokeWidth="3" />
              <text x={x(e.date)} y="36" textAnchor="middle" fontSize="26" fontWeight="600" fill={sel ? C.accent : C.ink} className="t-disp">{e.label}</text>
            </g>
          )
        })}
      </svg>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, marginTop: 30 }}>
        {t.map((e, k) => {
          const sel = k === pick
          return (
            <div key={e.date} className="card hit" onClick={() => setPick(k)} style={{ minHeight: 380, padding: 34, borderTop: `6px solid ${sel ? C.accent : 'rgba(0,0,0,.15)'}`, background: sel ? '#fff' : undefined, boxShadow: sel ? '0 14px 40px rgba(0,0,0,.08)' : 'none', transition: 'all .25s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 22, color: sel ? C.accent : C.ink, opacity: sel ? 1 : .6 }}>{e.label}</span>
                <Icon name={ic[k]} size={40} color={sel ? C.accent : C.grey} />
              </div>
              <div className="disp" style={{ fontSize: 32, fontWeight: 600, marginTop: 26, lineHeight: 1.12 }}>{e.title}</div>
              <div style={{ fontSize: 23, marginTop: 14, opacity: .75, lineHeight: 1.45 }}>{e.detail}</div>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

// ---------- star schema ----------
export function Schema({ s }) {
  const facts_ = [['fct_attendance', 'Attendance', 'ticket', 1], ['fct_web_traffic', 'Web traffic', 'globe', 0], ['fct_ads', 'Google Ads', 'megaphone', 0], ['fct_shop_sales', 'Shop sales', 'cart', 0], ['fct_daily_context', 'Daily context', 'sun', 0]]
  const [hl, setHl] = useState(null)
  const cx = 760, cy = 330
  return (
    <Frame s={s} theme="dark" window="Marts layer · hover a table" sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 40, height: '100%' }}>
        <svg width="1260" height="640" viewBox="0 0 1260 640">
          {facts_.map(([id, n, i, site], k) => {
            const a = Math.PI + (k / (facts_.length - 1)) * Math.PI
            const x = cx - 180 + 500 * Math.cos(a) * .95 + 180, y = cy + 270 * Math.sin(a) * -1 * -1
            const px = 30 + k * 245, py = k % 2 ? 90 : 20
            const on = hl == null || hl === id
            return (
              <g key={id} onMouseEnter={() => setHl(id)} onMouseLeave={() => setHl(null)} className="hit" opacity={on ? 1 : .3}>
                <line x1={px + 100} y1={py + 90} x2={cx} y2={cy - 50} stroke="#f1ece4" strokeOpacity=".4" strokeWidth="2" />
                {site ? <line x1={px + 100} y1={py + 90} x2={1080} y2={500} stroke={C.accentSoft} strokeWidth="2" strokeDasharray="6 6" /> : null}
                <rect x={px} y={py} width="200" height="90" rx="6" fill="#1f1f1f" stroke="rgba(255,255,255,.2)" />
                <SvgIcon name={i} x={px + 34} y={py + 45} size={30} color="#f1ece4" />
                <text x={px + 62} y={py + 53} fontSize="22" fill="#f1ece4">{n}</text>
              </g>
            )
          })}
          <rect x={cx - 170} y={cy - 50} width="340" height="130" rx="8" fill={ENTITY.bigquery} />
          <SvgIcon name="calendar" x={cx - 110} y={cy + 15} size={46} color="#fff" />
          <text x={cx - 70} y={cy + 6} fontSize="32" fill="#fff" fontWeight="600" className="t-disp">dim_date</text>
          <text x={cx - 70} y={cy + 42} fontSize="20" fill="#fff" opacity=".75" className="t-mono">{F.calendarDays.label} days</text>
          <rect x="960" y="460" width="260" height="100" rx="8" fill={C.accent} />
          <SvgIcon name="pin" x={1000} y={510} size={40} color="#fff" />
          <text x="1030" y="502" fontSize="30" fill="#fff" fontWeight="600" className="t-disp">dim_site</text>
          <text x="1030" y="536" fontSize="20" fill="#fff" opacity=".75" className="t-mono">3 sites</text>
          <line x1={cx} y1={cy + 80} x2={cx} y2={560} stroke="#fff" strokeOpacity=".15" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 36 }}>
          <div style={{ display: 'flex', gap: 18 }}><span style={{ width: 40, height: 3, background: '#f1ece4', opacity: .6, marginTop: 16 }} /><span style={{ fontSize: 26 }}>Every fact table joins <b>dim_date</b></span></div>
          <div style={{ display: 'flex', gap: 18 }}><span style={{ width: 40, borderTop: `3px dashed ${C.accentSoft}`, marginTop: 16 }} /><span style={{ fontSize: 26 }}>Attendance also joins <b>dim_site</b></span></div>
          <div className="mono" style={{ fontSize: 22, opacity: .6 }}>{F.martTables.label} report-ready tables in total</div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- volume ----------
export function Volume({ s }) {
  const rows = [
    ['Web traffic rows', F.ga4Rows.value, 'globe', 'Oct 2023 – ' + F.ga4End.label],
    ['ACME check-ins', F.acmeCheckins.value, 'ticket', F.acmeStart.label + ' – ' + F.acmeEnd.label],
    ['Shop orders (mock)', F.shopifyOrders.value, 'cart', `${F.shopifyProducts.label} products`],
    ['Calendar days', F.calendarDays.value, 'calendar', `${F.closedDays.label} closed days flagged`],
    ['Weather days', F.weatherDays.value, 'sun', 'daily history'],
  ]
  const max = rows[0][1]
  const { on, off, el } = useTip()
  return (
    <Frame s={s} theme="light" window={`ACME ${F.acmeStart.label} – ${F.acmeEnd.label} · GA4 to ${F.ga4End.label}`} sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '640px 1fr', gap: 80, height: '100%', alignItems: 'center' }}>
        <div>
          <div className="kicker">Rows in the warehouse</div>
          <div className="hero" style={{ fontSize: 170, color: C.accent, marginTop: 20 }}>1.6M</div>
          <div style={{ fontSize: 26, marginTop: 24, opacity: .75 }}>web traffic and ticket check-ins combined, across {F.martTables.label} report-ready tables</div>
        </div>
        <div style={{ position: 'relative' }}>
          {rows.map(([l, v, i, d], k) => (
            <div key={l} style={{ padding: '16px 0', borderTop: '1px solid rgba(0,0,0,.12)' }} className="hit" onMouseEnter={on(100 + (v / max) * 600, k * 104 + 10, <span><b>{fmt(v)}</b> · {l}</span>)} onMouseLeave={off}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 26 }}><Icon name={i} size={30} color={k < 2 ? C.accent : C.grey} />{l}</span>
                <span className="disp" style={{ fontSize: 34, fontWeight: 600 }}>{fmt(v)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
                <div style={{ height: 10, width: `${Math.max((v / max) * 100, .6)}%`, background: k < 2 ? C.accent : C.grey, borderRadius: 2 }} />
                <span className="mono" style={{ fontSize: 20, opacity: .5, whiteSpace: 'nowrap' }}>{d}</span>
              </div>
            </div>
          ))}
          {el}
        </div>
      </div>
    </Frame>
  )
}

// ---------- validation: monthly line + match ----------
export function Validation({ s }) {
  const m = facts.monthlyAttendance
  const { on, off, el } = useTip()
  const W = 1080, H = 460, max = 25000
  const x = (i) => (i / 11) * W, y = (v) => H - (v / max) * H
  const line = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  return (
    <Frame s={s} theme="light" window="Fiscal years Jul–Jun · all three sites" sources={['looker', 'buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 440px', gap: 60, height: '100%' }}>
        <div style={{ position: 'relative' }}>
          <svg width="1200" height="560" viewBox="-90 -20 1200 560" style={{ overflow: 'visible' }}>
            {[0, 5000, 10000, 15000, 20000, 25000].map((t) => <g key={t}><line x1="0" x2={W} y1={y(t)} y2={y(t)} stroke={C.ink} strokeOpacity=".08" /><text x="-16" y={y(t) + 7} textAnchor="end" fontSize="20" className="t-mono" opacity=".5">{t ? t / 1000 + 'K' : 0}</text></g>)}
            {m.months.map((mo, i) => <text key={mo} x={x(i)} y={H + 36} textAnchor="middle" fontSize="20" className="t-mono" opacity=".5">{mo}</text>)}
            <path d={line(m.FY25)} fill="none" stroke={ENTITY.FY25} strokeWidth="4" />
            <path d={line(m.FY26)} fill="none" stroke={ENTITY.FY26} strokeWidth="4" />
            {['FY25', 'FY26'].map((fy) => m[fy].map((v, i) => <circle key={fy + i} cx={x(i)} cy={y(v)} r="7" fill={ENTITY[fy]} className="hit" onMouseEnter={on(x(i) + 90, y(v) + 20, <span>{m.months[i]} {fy}: <b>{fmt(v)}</b></span>)} onMouseLeave={off} />))}
            <text x={x(11) + 14} y={y(m.FY26[11]) - 26} fontSize="24" fill={ENTITY.FY26} fontWeight="600">FY26</text>
            <text x={x(11) + 14} y={y(m.FY25[11]) + 44} fontSize="24" fill="#8b8680" fontWeight="600">FY25</text>
            <text x={x(0)} y={y(22996) - 26} fontSize="22" opacity=".7">summer peak</text>
            <line x1={x(6)} x2={x(6)} y1={y(6519) + 14} y2={y(6519) + 50} stroke={C.ink} strokeOpacity=".4" />
            <text x={x(6)} y={y(6519) + 76} textAnchor="middle" fontSize="22" opacity=".7">winter low</text>
          </svg>
          {el}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34 }}>
          <div>
            <div className="kicker">Our total vs HHC’s own count</div>
            <div style={{ fontSize: 22, opacity: .7, marginTop: 10, lineHeight: 1.4 }}>Yearly ACME attendance in our warehouse, compared with HHC’s separate weekly summary. Negative = we count slightly fewer.</div>
          </div>
          {[['FY25', F.matchFY25.label], ['FY26', F.matchFY26.label]].map(([fy, v]) => (
            <div key={fy} style={{ borderTop: `4px solid ${ENTITY[fy]}`, paddingTop: 18 }}>
              <div className="mono" style={{ fontSize: 22, opacity: .6 }}>{fy} difference</div>
              <div className="hero" style={{ fontSize: 110, color: fy === 'FY26' ? C.accent : C.ink, marginTop: 8 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

// ---------- integrity: calendar dot grid ----------
// Day offsets (from Jul 1, 2019) of the four holidays all sites close: New Year's, Easter, Thanksgiving, Christmas
const CLOSED_DATES = ['2019-11-28', '2019-12-25', '2020-01-01', '2020-04-12', '2020-11-26', '2020-12-25', '2021-01-01', '2021-04-04', '2021-11-25', '2021-12-25', '2022-01-01', '2022-04-17', '2022-11-24', '2022-12-25', '2023-01-01', '2023-04-09', '2023-11-23', '2023-12-25', '2024-01-01', '2024-03-31', '2024-11-28', '2024-12-25', '2025-01-01', '2025-04-20', '2025-11-27', '2025-12-25', '2026-01-01', '2026-04-05', '2026-11-26', '2026-12-25', '2027-01-01', '2027-03-28', '2027-11-25', '2027-12-25']
export function Integrity({ s }) {
  const total = F.calendarDays.value
  const cols = 120, r = 3.4, gap = 8.6
  const closedIdx = new Set(CLOSED_DATES.map((d) => Math.round((Date.parse(d) - Date.parse('2019-07-01')) / 864e5)))
  return (
    <Frame s={s} theme="dark" window={`${F.calendarDays.label}-day calendar, ${F.calendarSpan.label} · one dot per day`} sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 520px', gap: 70, height: '100%', alignItems: 'center' }}>
        <div>
          <svg width={cols * gap} height={Math.ceil(total / cols) * gap}>
            {Array.from({ length: total }, (_, i) => (
              <circle key={i} cx={(i % cols) * gap + r} cy={Math.floor(i / cols) * gap + r} r={closedIdx.has(i) ? r + 1.6 : r * .8} fill={closedIdx.has(i) ? C.accentSoft : '#f1ece4'} opacity={closedIdx.has(i) ? 1 : .28} />
            ))}
          </svg>
          <div className="mono" style={{ display: 'flex', gap: 34, fontSize: 20, marginTop: 20, opacity: .75 }}>
            <span>● {F.operatingDays.label} operating days</span><span style={{ color: C.accentSoft }}>● {F.closedDays.label} holidays when all three sites close</span>
          </div>
          <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            <div style={{ borderTop: `3px solid ${C.accentSoft}`, paddingTop: 16 }}>
              <div className="disp" style={{ fontSize: 28, fontWeight: 600 }}>Where the {F.closedDays.label} comes from</div>
              <div style={{ fontSize: 23, opacity: .8, marginTop: 8 }}>8 New Year’s + 8 Easters + 9 Thanksgivings + 9 Christmases. Each date counts once, not once per museum.</div>
            </div>
            <div style={{ borderTop: `3px solid ${C.accentSoft}`, paddingTop: 16 }}>
              <div className="disp" style={{ fontSize: 28, fontWeight: 600 }}>How averages use it</div>
              <div style={{ fontSize: 23, opacity: .8, marginTop: 8 }}>Check-ins ÷ operating days, so shared holidays don’t pull averages down. Closures at only one site are not included.</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div>
            <div className="hero" style={{ fontSize: 150, color: C.accentSoft }}>{F.orphans.label}</div>
            <div style={{ fontSize: 26, marginTop: 10 }}>broken links across <b>{F.refChecks.label}</b> referential checks</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {['Every fact row has a date', 'Every attendance row has a site', 'Shared holidays excluded from averages'].map((t) => (
              <div key={t} style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 24 }}><Icon name="check" size={30} color={C.accentSoft} />{t}</div>
            ))}
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.35, borderTop: '1px solid rgba(255,255,255,.2)', paddingTop: 18 }}>
            <b>Why it matters:</b> holidays don’t distort daily averages, and no one has to remove them by hand.
          </div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- built for a small team ----------
export function SmallTeam({ s }) {
  const it = [
    ['dollar', 'Free-tier cost', 'Runs within BigQuery’s free tier'],
    ['eye', 'Clean views', 'Dashboards read views, never raw tables'],
    ['search', 'Clear names', 'Tables named by source and content'],
    ['plus', 'Plug-in sources', 'New sources join the same model'],
  ]
  return (
    <Frame s={s} theme="light" window="Design principles" sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', height: '100%', alignItems: 'end', paddingBottom: 40 }}>
        {it.map(([i, t, d], k) => (
          <R at={k + 1} key={t} style={{ padding: '0 36px', borderLeft: '1px solid rgba(0,0,0,.15)', height: `${55 + k * 12}%`, display: 'flex', flexDirection: 'column' }}>
            <div className="mono" style={{ fontSize: 22, color: C.accent }}>0{k + 1}</div>
            <Icon name={i} size={60} color={C.ink} style={{ marginTop: 24 }} />
            <div className="disp" style={{ fontSize: 38, fontWeight: 600, marginTop: 'auto' }}>{t}</div>
            <div style={{ fontSize: 25, opacity: .72, marginTop: 12 }}>{d}</div>
          </R>
        ))}
      </div>
    </Frame>
  )
}

// ---------- handoff: deliverables + support ----------
export function Handoff({ s }) {
  const items = [
    ['layers', 'Pipeline overview & build log', 'Architecture, sources, transformations and checks'],
    ['chart', 'Power BI data model guide', 'Relationships, table grain and report measures'],
    ['refresh', 'Scheduling guide & refresh runner', 'The weekly pipeline and how to recover a failed step'],
    ['plug', 'Ingestion & materialization scripts', 'Reload ACME, GA4, weather and the sheets'],
    ['shield', 'Build, audit & DDL export scripts', 'Rebuild and re-verify the warehouse'],
    ['sheet', 'Final report & presentation', 'Results, known limits and transition priorities'],
  ]
  return (
    <Frame s={s} theme="dark" window="Transition handoff package" sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 430px', gap: 54, height: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20, alignContent: 'center' }}>
          {items.map(([i, t, d]) => (
            <div key={t} className="card" style={{ display: 'flex', gap: 18, alignItems: 'flex-start', border: '1px solid rgba(255,255,255,.1)', padding: 24 }}>
              <Icon name={i} size={38} color={C.accentSoft} />
              <div>
                <div className="disp" style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.15 }}>{t}</div>
                <div style={{ fontSize: 19, opacity: .65, marginTop: 8, lineHeight: 1.4 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26, borderLeft: `3px solid ${C.accent}`, paddingLeft: 42 }}>
          <Icon name="users" size={60} color={C.accentSoft} />
          <div className="disp" style={{ fontSize: 42, fontWeight: 600, lineHeight: 1.1 }}>Help is a message away</div>
          <div style={{ fontSize: 24, opacity: .78, lineHeight: 1.5 }}>We stay available through the transition — production credentials, hosted scheduling, report acceptance, and any questions along the way.</div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- source status grid ----------
export function Status({ s }) {
  const src = [
    ['globe', 'Google Analytics', 'live', `${F.ga4Rows.label} rows`],
    ['sun', 'Weather', 'live', `${F.weatherDays.label} days`],
    ['megaphone', 'Google Ads', 'live', `${F.adsCampaigns.label} campaigns`],
    ['ticket', 'ACME', 'sandbox', `${F.acmeCheckins.label} test check-ins from the sandbox API`],
    ['cart', 'Shopify', 'mock', 'mock orders, to test loading from the Shopify API'],
    ['calendar', 'Convention center', 'manual', <>events copied from pittsburghcc.com<wbr />/events; no API found</>],
  ]
  const tag = { live: 'Live', sandbox: 'Sandbox API', mock: 'Mock data', manual: 'Manual' }
  return (
    <Frame s={s} theme="dark" window="Status as of Dec 6, 2026" sources={['buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 20, height: '100%', paddingBottom: 50 }}>
        {src.map(([i, n, st, d]) => {
          const live = st === 'live'
          return (
            <div key={n} className="card" style={{ padding: '36px 26px', display: 'flex', flexDirection: 'column', border: live ? '1px solid rgba(255,255,255,.1)' : `2px dashed ${C.accentSoft}`, background: live ? undefined : 'transparent' }}>
              <Icon name={i} size={56} color={live ? '#f1ece4' : C.accentSoft} />
              <div className="disp" style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.15, marginTop: 30, minHeight: 70 }}>{n}</div>
              <div style={{ fontSize: 22, opacity: .7, marginTop: 14 }}>{d}</div>
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 16, height: 16, borderRadius: 8, background: live ? '#7fbf7f' : 'none', border: live ? 'none' : `2px solid ${C.accentSoft}` }} />
                <span className="mono" style={{ fontSize: 22, textTransform: 'uppercase', color: live ? '#f1ece4' : C.accentSoft }}>{tag[st]}</span>
              </div>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}
