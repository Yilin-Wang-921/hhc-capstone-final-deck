import React, { useMemo, useState } from 'react'
import { geoMercator, geoPath, geoConicConformal } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import counties from 'us-atlas/counties-10m.json'
import world from 'world-atlas/countries-50m.json'
import { facts, ENTITY, C } from '../data/index.js'
import { useTip, fmt } from '../engine/core.jsx'

const states = feature(counties, counties.objects.states)
const allCounties = feature(counties, counties.objects.counties)
const PA = states.features.find((f) => f.id === '42')
const paCounties = allCounties.features.filter((f) => String(f.id).startsWith('42'))
const NEIGH = ['39', '54', '24', '10', '34', '36'] // OH WV MD DE NJ NY
const neighbours = states.features.filter((f) => NEIGH.includes(f.id))
const ALLEGHENY = '42003', WASHINGTON = '42125'

/** Western-Pennsylvania map of HHC's three sites, with callout labels (the two Pittsburgh sites are ~1 mile apart). */
export function SitesMap({ w = 1060, h = 740, dark = true }) {
  const { on, off, el } = useTip()
  const proj = useMemo(() => geoConicConformal().parallels([39.9, 42]).rotate([77.8, 0]).fitExtent([[10, 10], [w - 10, h - 10]], PA), [w, h])
  const path = geoPath(proj)
  const ink = dark ? '#f1ece4' : C.ink
  const sites = facts.sites
  // callout end-points (offsets in px from the dot)
  const call = { hhc: [150, -150], fp: [150, -40], mc: [150, 90] }
  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      <svg width={w} height={h} style={{ overflow: 'hidden' }}>
        {neighbours.map((f) => <path key={f.id} d={path(f)} fill="none" stroke={ink} strokeOpacity=".1" strokeWidth="1.2" />)}
        {paCounties.map((f) => (
          <path key={f.id} d={path(f)} fill={f.id === ALLEGHENY || f.id === WASHINGTON ? (dark ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.07)') : (dark ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.025)')} stroke={ink} strokeOpacity=".14" strokeWidth=".8" />
        ))}
        <path d={path(PA)} fill="none" stroke={ink} strokeOpacity=".5" strokeWidth="2" />
        <text x={path.centroid(PA)[0] + 30} y={path.centroid(PA)[1] + 10} fill={ink} opacity=".3" fontSize="32" className="t-disp" letterSpacing="8">PENNSYLVANIA</text>
        {sites.map((s) => {
          const [x, y] = proj([s.lon, s.lat]); const [dx, dy] = call[s.id]
          return (
            <g key={s.id} className="hit" onMouseEnter={on(x, y, <span><b>{s.full}</b><br />{s.town} · ~{fmt(s.avgDaily)} check-ins/day</span>)} onMouseLeave={off}>
              <polyline points={`${x},${y} ${x + dx * .55},${y + dy} ${x + dx},${y + dy}`} fill="none" stroke={ENTITY[s.id]} strokeWidth="2" />
              <circle cx={x} cy={y} r="9" fill={ENTITY[s.id]} stroke={dark ? '#121212' : '#fff'} strokeWidth="2.5" />
              <text x={x + dx + 12} y={y + dy + 9} fill={ink} fontSize="26" fontWeight="600">{s.name}</text>
              <text x={x + dx + 12} y={y + dy + 38} fill={ink} fontSize="20" opacity=".55" className="t-mono">{s.town}</text>
            </g>
          )
        })}
        {(() => { const a = proj([facts.sites[0].lon, facts.sites[0].lat]), b = proj([facts.sites[2].lon, facts.sites[2].lat]); return (
          <g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeOpacity=".5" strokeDasharray="3 5" />
            <text x={(a[0] + b[0]) / 2 + 14} y={(a[1] + b[1]) / 2 + 22} textAnchor="start" fill={ink} opacity=".7" fontSize="20" className="t-mono">~{facts.f.mcDistance.value} mi</text></g>) })()}
      </svg>
      {el}
    </div>
  )
}

const land = feature(world, world.objects.countries)
const borders = mesh(world, world.objects.countries, (a, b) => a !== b)
/** North-Atlantic map: museum case studies (by stack colour) and peer museums (hollow). */
export function MuseumMap({ w = 1700, h = 640, dark = false, show = 'cases', onPick, picked }) {
  const ink = dark ? '#f1ece4' : C.ink
  const proj = useMemo(() => geoMercator().fitExtent([[0, 0], [w, h]], { type: 'MultiPoint', coordinates: [[-124, 50], [6, 50], [-124, 30], [6, 30], [-60, 57]] }), [w, h])
  const path = geoPath(proj)
  const cases = facts.caseStudies, peers = facts.peers
  const hhc = facts.sites[0]
  const stackColor = (s) => (s === 'azure' ? ENTITY.azure : s === 'bigquery' ? ENTITY.bigquery : C.grey)
  // fan out London's three museums so labels don't collide
  const ldnOff = { nhm: [-58, 34], bm: [0, -40], va: [58, 34], met: [40, 40], mos: [60, -40] }
  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <defs><clipPath id="mm-clip"><rect width={w} height={h} /></clipPath></defs>
      <g clipPath="url(#mm-clip)">
        <path d={path(land)} fill={dark ? '#1f1f1f' : '#e6dfd3'} />
        <path d={path(borders)} fill="none" stroke={dark ? '#121212' : C.paper} strokeWidth="1" />
      </g>
      {(() => { const [x, y] = proj([hhc.lon, hhc.lat]); return (
        <g><circle cx={x} cy={y} r="13" fill={C.accent} /><circle cx={x} cy={y} r="24" fill="none" stroke={C.accent} strokeWidth="2" opacity=".5" />
          <text x={x} y={y + 52} textAnchor="middle" fontSize="22" fontWeight="600" fill={C.accent}>HHC</text></g>) })()}
      {show !== 'peers' && cases.map((c) => {
        let [x, y] = proj([c.lon, c.lat]); const o = ldnOff[c.id] || [0, 0]; const bx = x + o[0], by = y + o[1]
        const sel = picked === c.id
        return (
          <g key={c.id} className="hit" onClick={() => onPick?.(c.id)}>
            {ldnOff[c.id] && <line x1={x} y1={y} x2={bx} y2={by} stroke={ink} strokeOpacity=".35" />}
            <circle cx={bx} cy={by} r={sel ? 20 : 15} fill={stackColor(c.stack)} stroke={sel ? ink : (dark ? '#121212' : '#fff')} strokeWidth={sel ? 3 : 2} />
            <text x={c.id === 'met' || c.id === 'mos' ? bx + 24 : bx} y={c.id === 'met' || c.id === 'mos' ? by + 8 : by + (o[1] < 0 ? -28 : 44)} textAnchor={c.id === 'met' || c.id === 'mos' ? 'start' : 'middle'} fontSize="20" fontWeight={sel ? 700 : 500} fill={ink}>{c.id === 'nhm' ? 'NHM' : c.id === 'bm' ? 'British Museum' : c.id === 'va' ? 'V&A' : c.id === 'met' ? 'The Met' : 'Museum of Science'}</text>
          </g>
        )
      })}
      {show !== 'cases' && peers.map((p) => {
        const [x, y] = proj([p.lon, p.lat])
        return <circle key={p.id} cx={x} cy={y} r="10" fill={p.responded ? C.accent : 'none'} stroke={C.accent} strokeWidth="2.5" />
      })}
    </svg>
  )
}
