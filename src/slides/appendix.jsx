import React from 'react'
import { Frame, Icon } from '../engine/core.jsx'
import { F, facts, C, ENTITY } from '../data/index.js'

function Table({ head, rows, widths, size = 23, pad = 16 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: widths, fontSize: size }}>
      {head.map((h) => <div key={h} className="mono" style={{ fontSize: 20, opacity: .6, padding: '0 16px 14px 0', borderBottom: `2px solid ${C.ink}`, textTransform: 'uppercase', letterSpacing: '.05em' }}>{h}</div>)}
      {rows.map((r, i) => r.map((c, j) => (
        <div key={i + '-' + j} style={{ padding: `${pad}px 16px ${pad}px 0`, borderBottom: '1px solid rgba(0,0,0,.12)', fontWeight: j === 0 ? 600 : 400, lineHeight: 1.35 }}>{c}</div>
      )))}
    </div>
  )
}

export function AppCosts({ s }) {
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="Year-one estimates, USD · labor excluded" sources={['research', 'pbiRate', 'azureGrant']}>
      <Table head={['Platform', 'Year-one cost', 'Basis', 'Status', 'Reason']} widths="260px 230px 420px 190px 1fr" size={21} pad={10}
        rows={facts.platforms.map((p) => [p.name, p.costLabel, p.note, p.status, p.reason])} />
      <div style={{ marginTop: 24 }}>
        <Table head={['Configuration', 'Usage', 'Connector', 'Licences', 'Total']} widths="1fr 200px 200px 200px 200px" size={21} pad={8}
          rows={facts.configs.map((c) => [c.label, `$${c.usage}`, `$${c.connector}`, `$${c.licenses}`, `$${c.total}`])} />
      </div>
    </Frame>
  )
}

export function AppFree({ s }) {
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="Prices reviewed Oct 2026" sources={['bqPricing', 'pbiRate', 'azureGrant']}>
      <Table head={['Service', 'Free allowance', 'Charges begin']} widths="380px 1fr 1fr" size={26} rows={facts.freeTierTable} />
    </Frame>
  )
}

export function AppTables({ s }) {
  const rows = [
    ['fct_attendance', 'ACME check-ins by day and site', `${F.acmeCheckins.label} check-ins · ${F.acmeStart.label} – ${F.acmeEnd.label}`],
    ['fct_web_traffic', 'GA4 sessions and page views', `${F.ga4Rows.label} rows · to ${F.ga4End.label}`],
    ['fct_ads', 'Google Ads daily performance', `${F.adsCampaigns.label} campaigns`],
    ['fct_shop_sales', 'Shopify orders (mock)', `${F.shopifyOrders.label} orders · ${F.shopifyProducts.label} products`],
    ['fct_daily_context', 'Weather, events, RAD dates', `${F.weatherDays.label} weather days · ${F.radDates.label} RAD dates`],
    ['dim_date', 'Calendar with closed-day flag', `${F.calendarDays.label} days · ${F.closedDays.label} closed`],
    ['dim_site', 'History Center, Fort Pitt, Meadowcroft', '3 sites'],
  ]
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="Marts layer, Nov 2026" sources={['buildLog']}>
      <Table head={['Table', 'Contents', 'Volume']} widths="340px 1fr 1fr" rows={rows.map(([a, b, c]) => [<span className="mono">{a}</span>, b, c])} />
    </Frame>
  )
}

export function AppMarts({ s }) {
  // [table, contents, rows, MB read per refresh]
  const rows = [
    ['ga4_web_traffic', 'Website traffic detail (Google Analytics)', F.ga4Rows.label, 151],
    ['fact_attendance_daily', 'ACME check-ins by day and site', '2,271', 18],
    ['ga4_pages', 'Website traffic by page (Google Analytics)', '96,122', 10],
    ['fact_sales', 'Shopify sales by day and product (mock)', '5,346', 10],
    ['pghhistory_daily', 'Prior-year attendance, weather, convention events', '1,155', 10],
    ['fact_visitation_weekly', 'Weekly attendance and revenue summary', '424', 10],
    ['fact_ads_spend', 'Google Ads spend by day and campaign', '138', 10],
    ['acme_rad_staycation_tickets', 'RAD Staycation check-ins', '131', 10],
    ['dim_product', 'Shopify products (mock)', '29', 10],
    ['dim_date', 'Calendar', F.calendarDays.label, 0],
    ['dim_site', 'History Center, Fort Pitt, Meadowcroft', '3', 0],
  ]
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="hhc_marts, Dec 2026" sources={['bqConsole', 'buildLog']} bodyStyle={{ marginTop: 26 }}>
      <Table head={['Table', 'Contents', 'Rows', 'Storage', 'Read per refresh']} widths="440px 1fr 200px 200px 260px" size={22} pad={6}
        rows={[
          ...rows.map(([a, b, n, mb]) => [<span className="mono">{a}</span>, b, n, '0 MB', `${mb} MB`]),
          [<b>Total</b>, <b>{rows.length} tables</b>, '', <b>0 MB</b>, <b>{rows.reduce((x, r) => x + r[3], 0)} MB (~{F.refreshRead.label})</b>],
        ]} />
      <div style={{ fontSize: 22, lineHeight: 1.4, marginTop: 16, opacity: .78 }}>
        <b>Storage:</b> these tables are views, so they hold no data. HHC’s {F.hhcStorage.label} sits in the source tables behind them.<br />
        <b>Read per refresh:</b> BigQuery counts at least 10 MB per table. dim_date and dim_site are built into the view, so they count as 0.
      </div>
    </Frame>
  )
}

export function AppGrants({ s }) {
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="None guaranteed · confirm with funders" sources={['grants']}>
      <Table head={['Grant / funder', 'Type', 'Award', 'Deadline', 'Fit for HHC']} widths="420px 150px 250px 300px 1fr" rows={facts.grants} />
    </Frame>
  )
}

export function AppMethod({ s }) {
  const items = [
    ['Year-one cost', `Platform, connector and licence charges for the first year. Power BI assumes ${F.pbiUsers.label} Pro users at the nonprofit rate of ${F.pbiRate.label}. Labor is excluded.`],
    ['Validation', `Annual ACME totals in the warehouse compared with HHC's independent weekly summary: ${F.matchFY25.label} (FY25) and ${F.matchFY26.label} (FY26).`],
    ['Referential checks', `${F.refChecks.label} checks that every fact row joins to a date (and attendance to a site); ${F.orphans.label} orphan keys found.`],
    ['Operating days', `${F.calendarDays.label} calendar days minus ${F.closedDays.label} shared holidays when all sites close (New Year’s, Easter, Thanksgiving, Christmas) = ${F.operatingDays.label}. Closures at only one site are not included.`],
    ['Fit score', 'Five criteria scored 2 (strong), 1 (partial) or 0 (none), out of 10. Team judgment from vendor documentation.'],
    ['Fiscal year', 'July to June. FY26 = Jul 2025 – Jun 2026.'],
  ]
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" sources={['research', 'buildLog']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px 70px' }}>
        {items.map(([t, d]) => (
          <div key={t} style={{ borderTop: `3px solid ${C.ink}`, paddingTop: 16 }}>
            <div className="disp" style={{ fontSize: 30, fontWeight: 600 }}>{t}</div>
            <div style={{ fontSize: 23, marginTop: 10, opacity: .78, lineHeight: 1.45 }}>{d}</div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

export function AppRefs({ s }) {
  const refs = facts.references
  const half = Math.ceil(refs.length / 2)
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" sources={[]} window="Web sources reviewed Oct–Dec 2026; team documents listed in slide footers">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        {[refs.slice(0, half), refs.slice(half)].map((col, c) => (
          <div key={c}>
            {col.map(([t, u], i) => (
              <div key={u} style={{ padding: '12px 0', borderTop: '1px solid rgba(0,0,0,.12)' }}>
                <div style={{ fontSize: 22, fontWeight: 600 }}><span className="mono" style={{ color: C.accent, marginRight: 12 }}>[{c * half + i + 1}]</span>{t}</div>
                <a href={u} target="_blank" rel="noreferrer" className="mono" style={{ fontSize: 20, opacity: .6, color: 'inherit', wordBreak: 'break-all' }}>{u.replace(/^https?:\/\//, '').slice(0, 80)}</a>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  )
}
