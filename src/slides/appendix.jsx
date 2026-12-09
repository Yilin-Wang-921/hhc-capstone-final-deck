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
  // [table in hhc_marts, contents, volume, rows, MB BigQuery counts per Power BI refresh]
  const rows = [
    ['fact_attendance_daily', 'ACME check-ins by day and site', `${F.acmeCheckins.label} check-ins · ${F.acmeStart.label} – ${F.acmeEnd.label}`, '2,271', 18],
    ['fact_visitation_weekly', 'Weekly attendance and revenue', 'By fiscal week and site', '424', 10],
    ['ga4_web_traffic', 'GA4 sessions and page views', `${F.ga4Rows.label} rows · to ${F.ga4End.label}`, F.ga4Rows.label, 151],
    ['ga4_pages', 'GA4 website traffic by page', 'By page', '96,122', 10],
    ['fact_ads_spend', 'Google Ads daily performance', `${F.adsCampaigns.label} campaigns`, '138', 10],
    ['fact_sales', 'Shopify orders (mock)', `${F.shopifyOrders.label} orders · ${F.shopifyProducts.label} products`, '5,346', 10],
    ['pghhistory_daily', 'Weather, events, prior-year visits', `${F.weatherDays.label} weather days`, '1,155', 10],
    ['acme_rad_staycation_tickets', 'RAD Staycation check-ins', 'By RAD date', '131', 10],
    ['dim_date', 'Calendar with closed-day flag', `${F.calendarDays.label} days · ${F.closedDays.label} closed`, F.calendarDays.label, 0],
    ['dim_site', 'History Center, Fort Pitt, Meadowcroft', '3 sites', '3', 0],
    ['dim_product', 'Shopify products (mock)', `${F.shopifyProducts.label} products`, F.shopifyProducts.label, 10],
  ]
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window={`Data as of ${F.bqAsOf.label} (row counts: Dec 1)`} sources={['buildLog', 'bqConsole']} bodyStyle={{ marginTop: 22 }}>
      <Table head={['Table', 'Contents', 'Volume', 'Rows', 'Read per refresh']} widths="385px 425px 1fr 150px 240px" size={21} pad={3}
        rows={[
          ...rows.map(([n, d, v, r, mb]) => [<span className="mono">{n}</span>, d, v, r, `${mb} MB`]),
          ['Total', <b>{rows.length} tables</b>, '', '', <b>{rows.reduce((x, r) => x + r[4], 0)} MB (~{F.refreshRead.label})</b>],
        ]} />
      <div style={{ fontSize: 20, marginTop: 10, opacity: .75 }}>BigQuery counts at least 10 MB per table; dim_date and dim_site read no stored data, so they count as 0.</div>
      <div style={{ margin: '28px 0 12px', fontSize: 21 }}>
        <span className="disp" style={{ fontSize: 28, fontWeight: 600, marginRight: 20 }}>Where the storage comes from</span>
        All of it is in hhc_raw. The tables above are views, so they store nothing themselves.
      </div>
      <Table head={['Source', 'Google Analytics', 'Google Ads', 'ACME check-ins', 'All others', 'Total']} widths="250px 300px 270px 300px 270px 1fr" size={21} pad={3}
        rows={[
          ['Storage', '160 MB', '120 MB', '18 MB', 'Under 1 MB', <b>299 MB (~{F.hhcStorage.label})</b>],
          ['Share', '54%', '40%', '6%', 'Under 1%', <b>100%</b>],
        ]} />
    </Frame>
  )
}

export function AppChecks({ s }) {
  const rows = [
    ['ACME daily attendance', 'date', 'Check-ins per day'],
    ['ACME daily attendance', 'museum', 'Which site each check-in was at'],
    ['HHC weekly summary', 'museum', 'HHC’s own weekly attendance report'],
    ['Pittsburgh daily context', 'date', 'Weather, holidays, convention events'],
    ['GA4 web traffic', 'date', 'Website visits'],
    ['Google Ads spend', 'date', 'Daily ad cost and clicks'],
    ['Shop sales', 'date', 'Shopify orders'],
    ['Shop sales', 'product', 'What was sold'],
    ['RAD Staycation tickets', 'date', 'Weekly RAD tickets redeemed'],
  ].map((r, i) => [String(i + 1).padStart(2, '0'), ...r, '0'])
  return (
    <Frame s={s} theme="light" head={s.headline} headClass="sm" window="Final audit after Google Ads was added, Nov 2026" sources={['buildLog']}>
      <Table head={['#', 'Table checked', 'Must match a real…', 'What it holds', 'Broken links']} widths="70px 400px 300px 1fr 200px" size={22} pad={9} rows={rows} />
      <div style={{ fontSize: 22, opacity: .75, marginTop: 22, lineHeight: 1.45 }}>
        Each check confirms that every row links to a real date, museum or product, so nothing loaded is dropped when Power BI groups by day, site or product. These checks test how the warehouse is wired; they do not compare our totals with HHC’s separately kept counts.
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
    ['Referential checks', `${F.refChecks.label} checks that every fact row joins to a date (and attendance to a site); ${F.orphans.label} orphan keys found (see Appendix D).`],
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
