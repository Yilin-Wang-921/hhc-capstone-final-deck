import React, { useState, useContext } from 'react'
import { Frame, R, RG, Icon, SvgIcon, useStep, useTip, fmt, money, StepCtx, slideNo } from '../engine/core.jsx'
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

// ---------- free tier: two panels, click slides from storage to queries ----------
export function FreeTier({ s }) {
  const { step, print } = useContext(StepCtx)
  const used = F.hhcStorage.value, free = F.bqFreeStorage.value
  const MW = 820, mx = (v) => (v / free) * MW
  // queries: one month at Power BI Pro's maximum refresh schedule vs. the free 1 TB (1,024 GB)
  const month = F.refreshMonth.value, freeQ = F.bqFreeQuery.value * 1024
  const W = 770, H = 250, maxT = 4, maxC = 22
  const x = (tb) => (tb / maxT) * W, y = (usd) => H - (usd / maxC) * H
  const here = x(month / freeQ), limit = x(1), bill = (tb) => Math.max(0, tb - 1) * F.bqQueryOver.value
  const share = (month / freeQ) * 100
  const q = step >= 1
  const big = (n, l, col) => (
    <div><div className="hero" style={{ fontSize: 80, color: col }}>{n}</div><div style={{ fontSize: 24, opacity: .7, marginTop: 4 }}>{l}</div></div>
  )
  const bullets = (items) => (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 26 }}>
      {items.map((b, k) => (
        <li key={k} style={{ display: 'grid', gridTemplateColumns: '26px 1fr', gap: 14, fontSize: 32, lineHeight: 1.35 }}>
          <span style={{ width: 11, height: 11, borderRadius: 6, background: C.ink, marginTop: 16 }} /><span>{b}</span>
        </li>
      ))}
    </ul>
  )
  const panel = { width: 1696, flex: 'none', display: 'grid', gridTemplateColumns: '880px 1fr', gap: 70, alignItems: 'center', height: '100%' }
  const storage = (
    <div style={panel}>
      <div>
        <div style={{ display: 'flex', gap: 90 }}>
          {big(F.hhcStorage.label, 'HHC stores today', ENTITY.bigquery)}
          {big(F.bqFreeStorage.label, 'free every month', C.ink)}
        </div>
        <svg width={MW + 40} height="190" viewBox={`-10 -70 ${MW + 40} 190`} style={{ marginTop: 60, overflow: 'visible' }}>
          <rect x="0" y="0" width={MW} height="60" rx="6" fill="none" stroke={ENTITY.bigquery} strokeWidth="2.5" />
          <rect x="0" y="0" width={Math.max(mx(used), 8)} height="60" rx="6" fill={ENTITY.bigquery} />
          <path d={`M${Math.max(mx(used), 8) / 2} -8 L${Math.max(mx(used), 8) / 2} -40 L40 -40`} fill="none" stroke={C.ink} strokeWidth="2" />
          <text x="52" y="-32" fontSize="24" fontWeight="600">HHC: {F.hhcStorage.label}, {(used / free * 100).toFixed(1)}% of the free allowance</text>
          {[0, 2, 4, 6, 8, 10].map((t) => <text key={t} x={mx(t)} y="96" textAnchor={t ? 'middle' : 'start'} fontSize="20" className="t-mono" opacity=".55">{t} GB</text>)}
        </svg>
      </div>
      {bullets([
        <>That {F.hhcStorage.label} holds everything we loaded: about <b>1.6 million rows</b> of web traffic and ACME check-ins, plus the calendar, weather and shop tables (slide {slideNo('volume')}).</>,
        <>It is only {(used / free * 100).toFixed(1)}% of the free {F.bqFreeStorage.label}, so there is still <b>a long way to go</b>.</>,
        <>Beyond {F.bqFreeStorage.label}, storage costs about <b>{F.bqStorageOver.label} per GB a month</b>.</>,
      ])}
    </div>
  )
  const queries = (
    <div style={panel}>
      <div>
        <div style={{ display: 'flex', gap: 64 }}>
          {big(F.refreshRead.label, 'read per refresh', ENTITY.powerbi)}
          {big(F.refreshMonth.label, 'a month at most', ENTITY.powerbi)}
          {big(F.bqFreeQuery.label, 'free every month', C.ink)}
        </div>
        <svg width={W + 100} height={H + 118} viewBox={`-70 -30 ${W + 100} ${H + 118}`} style={{ marginTop: 34, overflow: 'visible' }}>
          <rect x="0" y="0" width={limit} height={H} fill={ENTITY.powerbi} opacity=".1" />
          <rect x={limit} y="0" width={W - limit} height={H} fill={C.accent} opacity=".07" />
          <text x="18" y="34" fontSize="24" fontWeight="600">Free</text>
          <text x={limit + 18} y="34" fontSize="24" fontWeight="600" fill={C.accent}>Paid: {F.bqQueryOver.label} per extra TB</text>
          <line x1={limit} x2={limit} y1="0" y2={H} stroke={C.accent} strokeWidth="2" strokeDasharray="7 6" />
          {[0, 10, 20].map((v) => <text key={v} x="-14" y={y(v) + 7} textAnchor="end" fontSize="20" className="t-mono" opacity=".55">${v}</text>)}
          <text x="-14" y="-8" textAnchor="end" fontSize="20" className="t-mono" opacity=".55">bill</text>
          {[0, 1, 2, 3, 4].map((v) => <text key={v} x={x(v)} y={H + 42} textAnchor={v ? 'middle' : 'start'} fontSize="20" className="t-mono" opacity=".55">{v} TB</text>)}
          <text x={W} y={H + 76} textAnchor="end" fontSize="20" className="t-mono" opacity=".55">data read per month →</text>
          <line x1="0" y1={H} x2={limit} y2={H} stroke={ENTITY.powerbi} strokeWidth="8" strokeLinecap="round" />
          <line x1={limit} y1={H} x2={W} y2={y(bill(maxT))} stroke={C.accent} strokeWidth="4" />
          {[2, 3, 4].map((v) => <g key={v}><circle cx={x(v)} cy={y(bill(v))} r="8" fill={C.accent} /><text x={x(v) - 14} y={y(bill(v)) - 14} textAnchor="end" fontSize="22" fontWeight="600" fill={C.accent}>{money(bill(v))}</text></g>)}
          <line x1={here + 26} x2={limit - 14} y1={H - 34} y2={H - 34} stroke={C.ink} strokeWidth="2" />
          <path d={`M${limit - 24} ${H - 41} L${limit - 12} ${H - 34} L${limit - 24} ${H - 27}`} fill="none" stroke={C.ink} strokeWidth="2" />
          <text x={(here + limit) / 2 + 8} y={H - 48} textAnchor="middle" fontSize="22">{Math.floor(100 - share)}% unused</text>
          <line x1={here} x2={here} y1={H - 14} y2={H - 108} stroke={C.ink} strokeWidth="2" />
          <text x={here} y={H - 148} fontSize="28" fontWeight="700">HHC is here</text>
          <text x={here} y={H - 118} fontSize="22">{F.refreshMonth.label}, $0</text>
          <circle cx={here} cy={H} r="15" fill={ENTITY.powerbi} stroke={C.ink} strokeWidth="3" />
        </svg>
      </div>
      {bullets([
        <>Opening or filtering the dashboard <b>does not trigger a refresh</b>; Power BI shows its own copy of the data.</>,
        <>Power BI allows a <b>maximum of {F.refreshMaxDay.label} refreshes a day</b>.</>,
        <>Each refresh only queries the <b>{F.martTables.label} tables in hhc_marts</b> (slide {slideNo('app-marts')}).</>,
        <>Website traffic is {F.refreshWebShare.label} of each refresh, so it is the one to watch as data grows.</>,
      ])}
    </div>
  )
  const tab = (on, n, l) => (
    <span className="mono" style={{ fontSize: 21, padding: '8px 18px', borderRadius: 20, border: `2px solid ${on ? C.ink : 'rgba(0,0,0,.2)'}`, background: on ? C.ink : 'none', color: on ? C.paper : C.ink, opacity: on ? 1 : .55, transition: 'all .5s ease' }}>{n} · {l}</span>
  )
  return (
    <Frame s={s} theme="light" window="Per month · 1 TB = 1,024 GB" sources={['bqPricing', 'bqConsole', 'pbiLicensing']}>
      {print ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, height: '100%' }}>
          <div style={{ zoom: .47 }}>{storage}</div><div style={{ zoom: .47 }}>{queries}</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ display: 'flex', gap: 14 }}>{tab(!q, 1, 'Storage: data kept in BigQuery')}{tab(q, 2, 'Queries: data Power BI reads')}</div>
          <div style={{ flex: 1, overflow: 'hidden', marginTop: 10 }}>
            <div style={{ display: 'flex', width: 1696 * 2 + 120, gap: 120, height: '100%', transform: `translateX(${q ? -(1696 + 120) : 0}px)`, transition: 'transform .8s cubic-bezier(.65,0,.35,1)' }}>
              {storage}{queries}
            </div>
          </div>
        </div>
      )}
    </Frame>
  )
}

// ---------- why pay for Power BI: the case ----------
export function WhyPBI({ s }) {
  const rows = [
    { i: 'building', t: 'Fits HHC’s Microsoft setup', d: 'HHC’s primary applications already run on Microsoft.', vs: 'Looker Studio: a separate Google environment' },
    { i: 'key', t: 'No new sign-ins or training', d: 'Staff open reports with the Microsoft accounts they already use every day.', vs: 'Looker Studio: a Google account and training for every viewer' },
    { i: 'users', t: 'Supported in-house', d: 'HHC’s IT team has Microsoft administrators and more resources to maintain it.', vs: 'Looker Studio: fewer in-house resources to maintain it' },
    { i: 'layers', t: 'One model covers every site', d: `A shared data model lets one page filter by site: ${F.lookerPages.value} pages become ${F.pbiPages.value}.`, vs: 'Looker Studio today: one copy of the report per site' },
  ]
  return (
    <Frame s={s} theme="dark" window="Year-one cost · 10 Power BI Pro users" sources={['review', 'pbiRate', 'caseStudies', 'computed']}>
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
          <div className="kicker">Why it fits HHC better than the free option</div>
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

// ---------- Power BI vs. Looker Studio: one slide, two views; same label positions in both ----------
const VS_ROWS = [
  // [icon, label, Power BI [ok, text], Looker Studio [ok, text]]; row order = left, right, left, right
  ['key', 'Access', [true, 'Existing Microsoft sign-in'], [false, 'Extra Google sign-in for every viewer']],
  ['zap', 'Load time', [true, 'Faster than Looker Studio'], [false, 'Slow loading, as staff report today']],
  ['eye', 'Report navigation', [true, `From ${F.lookerPages.value} pages to ${F.pbiPages.value} pages`], [false, `${F.lookerPages.value} pages, many repeated per site`]],
  ['users', 'Familiarity', [true, 'New, but looks and calculates like Excel'], [true, 'Staff already know the current report']],
  ['bulb', 'Training', [true, 'Builds on Excel and Microsoft skills'], [false, 'Training on Google’s environment and reporting']],
  ['mail', 'Email updates', [true, 'Sent automatically after each refresh'], [true, 'Scheduled PDFs by email']],
  ['layers', 'Long-term flexibility', [true, 'Data model, Excel-like formulas, room to grow'], [false, 'No data model; tables blended by hand']],
  ['dollar', 'Licensing cost', [false, `${F.pbiYear1.label} a year for ${F.pbiUsers.label} users`], [true, 'Free']],
]
function vsPanel(tool) {
  const pbi = tool === 'pbi'
  const col = pbi ? ENTITY.powerbi : ENTITY.looker
  return (
    <div style={{ width: 1696, flex: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <span className="disp" style={{ fontSize: 40, fontWeight: 600, color: col }}>{pbi ? 'Power BI' : 'Looker Studio'}</span>
        <span style={{ fontSize: 24, fontWeight: 600, padding: '4px 16px', borderRadius: 6, border: `2px solid ${col}`, background: pbi ? col : 'none', color: pbi ? C.ink : col }}>{pbi ? 'Recommended for HHC' : 'HHC’s current tool and backup option'}</span>
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 70, gridAutoRows: 118 }}>
        {VS_ROWS.map(([i, k, a, b]) => {
          const [ok, v] = pbi ? a : b
          return (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '1fr 44px', gap: 16, alignItems: 'center', borderTop: '1px solid rgba(0,0,0,.14)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: .65 }}>
                  <Icon name={i} size={28} color={C.ink} /><span className="mono" style={{ fontSize: 21 }}>{k}</span>
                </div>
                <div className="disp" style={{ fontSize: 29, fontWeight: 600, lineHeight: 1.2, marginTop: 8, whiteSpace: 'nowrap', color: ok ? C.ink : C.accent }}>{v}</div>
              </div>
              <Icon name={ok ? 'check' : 'alert'} size={40} stroke={2.2} color={ok ? col : C.accent} />
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 24, fontSize: 23, opacity: .8, display: 'flex', gap: 14, alignItems: 'center' }}>
        <Icon name={pbi ? 'mail' : 'refresh'} size={30} color={col} />
        {pbi
          ? 'Email updates go to staff with a Pro license; a Pro user can export a PDF for anyone else.'
          : 'Both tools use the same BigQuery tables, so Looker Studio can stay as a backup.'}
      </div>
    </div>
  )
}
export function VsTools({ s }) {
  const { step, print } = useContext(StepCtx)
  const lk = step >= 1
  const pick = (n) => /^#\/\d/.test(location.hash) && (location.hash = `#/${slideNo(s.id)}${n ? '/' + n : ''}`)
  const tab = (on, col, name, n) => (
    <button className="disp" onClick={(e) => { e.currentTarget.blur(); pick(n) }} style={{ cursor: 'pointer', fontSize: 28, fontWeight: 600, padding: '10px 26px', borderRadius: 6, border: `2px solid ${on ? col : 'rgba(0,0,0,.2)'}`, background: on ? col : 'none', color: on ? '#fff' : C.ink, opacity: on ? 1 : .5, transition: 'all .5s ease' }}>{name}</button>
  )
  return (
    <Frame s={s} theme="light" noFooter>
      {print ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div style={{ zoom: .47 }}>{vsPanel('pbi')}</div><div style={{ zoom: .47 }}>{vsPanel('looker')}</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: 22, opacity: .6, marginRight: 6 }}>BigQuery +</span>
            {tab(!lk, ENTITY.powerbi, 'Power BI', 0)}{tab(lk, ENTITY.looker, 'Looker Studio', 1)}
          </div>
          <div style={{ flex: 1, overflow: 'hidden', marginTop: 24 }}>
            <div style={{ display: 'flex', gap: 120, width: 1696 * 2 + 120, transform: `translateX(${lk ? -(1696 + 120) : 0}px)`, transition: 'transform .8s cubic-bezier(.65,0,.35,1)' }}>
              {vsPanel('pbi')}{vsPanel('looker')}
            </div>
          </div>
        </div>
      )}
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
