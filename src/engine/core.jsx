import React, { createContext, useContext, useState } from 'react'
import { SLIDES, SECTIONS, P, src as srcName } from '../data/index.js'

// ---------- step context: slides read the current click step ----------
export const StepCtx = createContext({ step: 0, print: false })
export const useStep = () => useContext(StepCtx).step

/** Reveal: hidden until the current step reaches `at`. `dimAfter` fades it once a later step arrives. */
export function R({ at = 1, children, className = '', style, as: Tag = 'div', dimAfter }) {
  const { step } = useContext(StepCtx)
  const off = step < at
  const dim = dimAfter != null && step >= dimAfter
  return <Tag className={`rv ${off ? 'off' : ''} ${dim ? 'dim' : ''} ${className}`} style={style}>{children}</Tag>
}
/** Same for SVG groups */
export function RG({ at = 1, children, ...rest }) {
  const { step } = useContext(StepCtx)
  return <g {...rest} className={`rv ${step < at ? 'off' : ''} ${rest.className || ''}`}>{children}</g>
}

// ---------- slide index helpers ----------
export const TIMED = SLIDES.filter((s) => !s.appendix)
export const slideNo = (id) => SLIDES.findIndex((s) => s.id === id) + 1
export const sectionNo = (sec) => SECTIONS.find((s) => s.id === sec)?.n

/** Frame: the shared slide chrome (mono label, headline, body, footer with data window + sources). */
export function Frame({ s, theme = 'light', head, sub, children, window: win, sources = [], className = '', style, bodyStyle, headClass = '', bg, noFooter }) {
  const sec = SECTIONS.find((x) => x.id === s.section)
  const n = String(slideNo(s.id)).padStart(2, '0')
  const who = s.presenter ? P[s.presenter]?.name.split(' ')[0] : ''
  return (
    <div className={`slide ${theme} ${className}`} style={style}>
      {bg}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <div className="label">
          <span className="num">{n}</span><span className="bar" />
          <span>{sec?.n !== 'A' ? `${sec?.n} · ` : ''}{sec?.title}</span>
          {who && <><span className="bar" /><span>{who}</span></>}
        </div>
        {head !== false && <h1 className={`head ${headClass}`}>{head ?? s.headline}</h1>}
        {sub && <p className="sub">{sub}</p>}
        <div className="body" style={bodyStyle}>{children}</div>
        {!noFooter && (
          <div className="footer">
            <span>{win || ''}</span>
            <span className="src">{sources.length ? 'Source: ' + sources.map(srcName).join(' · ') : ''}</span>
          </div>
        )}
      </div>
    </div>
  )
}

// ---------- tooltip ----------
export function useTip() {
  const [tip, setTip] = useState(null)
  const on = (x, y, content) => () => setTip({ x, y, content })
  const off = () => setTip(null)
  const el = tip ? <div className="tip" style={{ left: tip.x, top: tip.y }}>{tip.content}</div> : null
  return { on, off, el, tip }
}

// ---------- line icons (stroke only) ----------
const ICONS = {
  sheet: 'M5 3h10l4 4v14H5z M15 3v4h4 M8 11h8 M8 15h8 M8 19h5',
  table: 'M3 5h18v14H3z M3 10h18 M3 15h18 M9 5v14 M15 5v14',
  ticket: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z M14 7v10',
  refresh: 'M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7 M17 3.5a4 4 0 0 1 0 7.5 M19 14.5c1.8.9 3 2.8 3 5',
  person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8',
  building: 'M3 21h18 M5 21V10l7-5 7 5v11 M9 21v-6h6v6 M3 10h18',
  check: 'M4 12.5l5 5L20 6.5',
  alert: 'M12 3l10 18H2z M12 10v5 M12 18v.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2',
  dollar: 'M12 2v20 M17 6.5c-.8-1.5-2.7-2.5-5-2.5-2.8 0-5 1.4-5 3.6 0 5 10 2.6 10 8.2 0 2.2-2.2 3.7-5 3.7-2.5 0-4.5-1.1-5.3-2.8',
  link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1 M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  layers: 'M12 3l10 5-10 5L2 8z M2 13l10 5 10-5 M2 17.5l10 5 10-5',
  plug: 'M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
  calendar: 'M3 5h18v16H3z M3 10h18 M8 2v5 M16 2v5',
  chart: 'M3 3v18h18 M7 15l4-5 4 3 5-7',
  lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z M16 16l5 5',
  gauge: 'M3 16a9 9 0 0 1 18 0 M12 16l5-5 M3 16h2 M19 16h2 M12 7V5',
  shield: 'M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z M8.5 12l2.5 2.5 4.5-5',
  arrow: 'M4 12h16 M14 6l6 6-6 6',
  zap: 'M13 2L4 14h7l-1 8 9-12h-7z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z',
  key: 'M8 15a5 5 0 1 1 3.9-8.1L21 16v3h-3v-2h-2v-2h-2.1A5 5 0 0 1 8 15z M7 10h.01',
  plus: 'M12 5v14 M5 12h14',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  pin: 'M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  scale: 'M12 3v18 M5 21h14 M3 7h18 M6 7l-3 7a3 3 0 0 0 6 0z M18 7l-3 7a3 3 0 0 0 6 0z',
  flag: 'M5 21V4 M5 4h12l-2 4 2 4H5',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  cart: 'M3 4h2l2.5 11h11L21 7H6.2 M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
  megaphone: 'M3 10v4h4l8 5V5L7 10z M18 9a4 4 0 0 1 0 6',
  minus: 'M5 12h14',
}
export function Icon({ name, size = 40, stroke = 1.6, color = 'currentColor', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', ...style }}>
      <path d={ICONS[name] || ICONS.plus} />
    </svg>
  )
}
/** Same icon drawn inside an SVG at x,y */
export function SvgIcon({ name, x, y, size = 40, color = 'currentColor', stroke = 1.6 }) {
  const k = size / 24
  return <g transform={`translate(${x - size / 2},${y - size / 2}) scale(${k})`} fill="none" stroke={color} strokeWidth={stroke / k * k} strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[name]} /></g>
}

export const fmt = (n) => n.toLocaleString('en-US')
export const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 })
