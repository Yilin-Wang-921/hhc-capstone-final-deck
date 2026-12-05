import React, { useState } from 'react'
import { Frame, R, Icon, useStep } from '../engine/core.jsx'
import { F, facts, C, ENTITY } from '../data/index.js'

// ---------- 19 → 5 pages ----------
export function Consolidate({ s }) {
  const step = useStep()
  const groups = [['Web', 3], ['Ads', 3], ['Shop', 2], ['Attendance', 8], ['Trends', 3]]
  const pbi = ['Web Analytics', 'Google Ads', 'Shop', 'Attendance', 'Attendance Trends']
  return (
    <Frame s={s} theme="light" window="Report structure, Nov 2026" sources={['looker', 'pbi']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 1fr', alignItems: 'center', height: '100%' }}>
        <div>
          <div className="kicker">Looker Studio · {F.lookerPages.label} pages</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 120px)', gap: 16, marginTop: 30 }}>
            {Array.from({ length: F.lookerPages.value }, (_, i) => (
              <div key={i} style={{ height: 84, background: '#fbf8f3', border: '1px solid rgba(0,0,0,.15)', borderRadius: 4, padding: 10 }}>
                <div style={{ height: 6, width: '60%', background: ENTITY.looker, opacity: .6 }} />
                <div style={{ height: 4, width: '80%', background: C.ink, opacity: .12, marginTop: 10 }} />
                <div style={{ height: 4, width: '50%', background: C.ink, opacity: .12, marginTop: 6 }} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}><Icon name="arrow" size={70} color={C.accent} /></div>
        <R at={1}>
          <div className="kicker">Power BI · {F.pbiPages.label} pages</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30 }}>
            {pbi.map((p, k) => (
              <div key={p} style={{ height: 84, background: C.ink, color: '#fff', borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 20, borderLeft: `8px solid ${k === 3 ? C.accent : ENTITY.powerbi}` }}>
                <span className="mono" style={{ fontSize: 20, opacity: .55 }}>0{k + 1}</span>
                <span className="disp" style={{ fontSize: 30, fontWeight: 600 }}>{p}</span>
                {p === 'Shop' && <span className="mono" style={{ fontSize: 19, opacity: .6, marginLeft: 'auto' }}>online + in-store · mock data</span>}
              </div>
            ))}
          </div>
        </R>
      </div>
    </Frame>
  )
}

// ---------- location selector (interactive) ----------
export function Location({ s }) {
  const [site, setSite] = useState(null)
  const sites = facts.sites
  const max = Math.max(...sites.map((x) => x.avgDaily))
  return (
    <Frame s={s} theme="dark" window="Average daily check-ins, ACME Oct 2023 – Jul 2026 · click a site" sources={['pbi', 'buildLog']}>
      <div style={{ background: '#f3eee6', color: C.ink, borderRadius: 10, padding: '40px 50px', height: '92%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="disp" style={{ fontSize: 34, fontWeight: 600 }}>Attendance</span>
          <div style={{ display: 'flex', gap: 14 }}>
            {sites.map((x) => (
              <button key={x.id} onClick={() => setSite(site === x.id ? null : x.id)}
                style={{ border: `2px solid ${ENTITY[x.id]}`, background: site === x.id ? ENTITY[x.id] : 'transparent', color: site === x.id ? '#fff' : C.ink, fontSize: 22, padding: '10px 24px', borderRadius: 6, fontWeight: 600 }}>{x.name}</button>
            ))}
          </div>
        </div>
        <div className="mono" style={{ fontSize: 20, opacity: .55, marginTop: 14 }}>{site ? `Showing: ${sites.find((x) => x.id === site).full}` : 'Showing: all three sites'}</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 80, flex: 1, padding: '30px 60px 0' }}>
          {sites.map((x) => {
            const on = !site || site === x.id
            return (
              <div key={x.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: on ? 1 : .18, transition: 'opacity .3s' }}>
                <div className="hero" style={{ fontSize: 64, color: ENTITY[x.id] }}>{x.avgDaily}</div>
                <div style={{ width: '100%', height: `${(x.avgDaily / max) * 300}px`, background: ENTITY[x.id], marginTop: 14, borderRadius: '3px 3px 0 0' }} />
                <div style={{ fontSize: 24, fontWeight: 600, marginTop: 14 }}>{x.name}</div>
              </div>
            )
          })}
        </div>
      </div>
    </Frame>
  )
}

// ---------- web analytics screenshot ----------
export function WebPage({ s }) {
  return (
    <Frame s={s} theme="light" window="Latest 30 days to Nov 12, 2026 (GA4)" sources={['pbi']}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 60, height: '100%' }}>
        <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.18)', border: '1px solid rgba(0,0,0,.1)', alignSelf: 'start' }}>
          <img src="./img/pbi-web.png" alt="Power BI Web Analytics page" style={{ width: '100%', display: 'block' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40 }}>
          <div style={{ borderTop: `4px solid ${C.accent}`, paddingTop: 18 }}>
            <div className="hero" style={{ fontSize: 110, color: C.accent }}>{F.webViews30.label}</div>
            <div style={{ fontSize: 26, marginTop: 8 }}>page views</div>
          </div>
          <div style={{ borderTop: `4px solid ${C.ink}`, paddingTop: 18 }}>
            <div className="hero" style={{ fontSize: 110 }}>{F.webSessions30.label}</div>
            <div style={{ fontSize: 26, marginTop: 8 }}>sessions</div>
          </div>
          <div className="mono" style={{ fontSize: 20, opacity: .6 }}>each with change vs the prior 30 days</div>
        </div>
      </div>
    </Frame>
  )
}

// ---------- period selector (interactive) ----------
export function Period({ s }) {
  const end = new Date(F.ga4End.value + 'T12:00:00')
  const opts = [['30', 'Latest 30 days', 29], ['90', 'Latest 90 days', 89], ['365', 'Latest 12 months', 364], ['all', 'All dates', null]]
  const [o, setO] = useState('30')
  const cur = opts.find((x) => x[0] === o)
  const start = cur[2] == null ? new Date('2023-10-02T12:00:00') : new Date(end.getTime() - cur[2] * 864e5)
  const f = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const total = (end - new Date('2023-10-02T12:00:00')) / 864e5
  const left = ((start - new Date('2023-10-02T12:00:00')) / 864e5 / total) * 100
  return (
    <Frame s={s} theme="light" window={`Web data Oct 2, 2023 – ${F.ga4End.label}`} sources={['pbi', 'buildLog']}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', gap: 60 }}>
        <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          <span className="kicker">Period</span>
          <div className="seg">{opts.map(([k, l]) => <button key={k} className={o === k ? 'on' : ''} onClick={() => setO(k)}>{l}</button>)}</div>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 22, opacity: .55 }}>Header label</div>
          <div className="disp" style={{ fontSize: 76, fontWeight: 600, marginTop: 10 }}>Showing {f(start)} – {f(end)}</div>
        </div>
        <div>
          <div style={{ position: 'relative', height: 56, background: 'rgba(0,0,0,.06)', borderRadius: 4 }}>
            <div style={{ position: 'absolute', left: `${left}%`, right: 0, top: 0, bottom: 0, background: C.accent, borderRadius: 4, transition: 'left .4s' }} />
          </div>
          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, opacity: .55, marginTop: 12 }}>
            <span>Oct 2023</span><span>2024</span><span>2025</span><span>{F.ga4End.label} · latest refresh</span>
          </div>
        </div>
      </div>
    </Frame>
  )
}
