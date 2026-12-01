import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react'
import { SLIDES, SECTIONS, P, fill, facts } from '../data/index.js'
import { StepCtx } from './core.jsx'
import REG from '../slides/index.jsx'

const N = SLIDES.length
const clamp = (i) => Math.max(0, Math.min(N - 1, i))

// ---------- hash routing: #/7/2 (slide 7, click 2), #/presenter, #/grid, #/print ----------
function parse() {
  const h = location.hash.replace(/^#\/?/, '')
  const [a, b] = h.split('/')
  if (a === 'presenter' || a === 'grid' || a === 'print') return { view: a, i: clamp((+b || 1) - 1), step: 0 }
  return { view: 'deck', i: clamp((+a || 1) - 1), step: Math.max(0, +b || 0) }
}
const chan = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('hhc-deck') : null

/** A slide rendered at 1920×1080 */
export function SlideView({ i, step, print }) {
  const s = SLIDES[i]
  const Comp = REG[s.id] || Missing
  return (
    <StepCtx.Provider value={{ step: print ? 99 : step, print }}>
      <Comp s={s} />
    </StepCtx.Provider>
  )
}
function Missing({ s }) {
  return <div className="slide light"><div className="label">{s.id}</div><h1 className="head">{s.headline}</h1><p className="sub">[placeholder]</p></div>
}

/** Scales a 1920×1080 stage to fit a box */
function Scaled({ w, h, children, fit = true }) {
  const k = fit ? Math.min(w / 1920, h / 1080) : w / 1920
  return (
    <div className="stage-wrap" style={{ width: 1920 * k, height: 1080 * k }}>
      <div className="stage" style={{ transform: `scale(${k})` }}>{children}</div>
    </div>
  )
}
function useBox(ref) {
  const [box, setBox] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [ref])
  return box
}

export default function App() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const f = () => setRoute(parse())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('printing', route.view === 'print')
    if (route.view === 'print') { document.documentElement.style.overflow = 'visible'; document.body.style.overflow = 'visible'; document.getElementById('root').style.height = 'auto' }
  }, [route.view])
  if (route.view === 'print') return <PrintView />
  if (route.view === 'grid') return <GridView />
  if (route.view === 'presenter') return <Presenter start={route.i} />
  return <Deck i={route.i} step={route.step} />
}

// ---------- navigation shared by deck + presenter ----------
function useNav(i, step, { broadcast = true } = {}) {
  const go = useCallback((ni, ns = 0, from) => {
    ni = clamp(ni)
    ns = Math.max(0, Math.min(SLIDES[ni].steps, ns))
    location.hash = `#/${ni + 1}${ns ? '/' + ns : ''}`
    if (broadcast && chan && from !== 'remote') chan.postMessage({ type: 'goto', i: ni, step: ns })
  }, [broadcast])
  const next = useCallback(() => (step < SLIDES[i].steps ? go(i, step + 1) : i < N - 1 && go(i + 1, 0)), [i, step, go])
  const prev = useCallback(() => (step > 0 ? go(i, step - 1) : i > 0 && go(i - 1, SLIDES[i - 1].steps)), [i, step, go])
  return { go, next, prev }
}
function useKeys(handlers) {
  useEffect(() => {
    const f = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return
      const h = handlers[e.key]
      if (h) { e.preventDefault(); h(e) }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [handlers])
}
const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())

// ---------- main deck ----------
function Deck({ i, step }) {
  const vp = useRef(null)
  const box = useBox(vp)
  const [notes, setNotes] = useState(false)
  const { go, next, prev } = useNav(i, step)
  // follow presenter window
  useEffect(() => {
    if (!chan) return
    const f = (e) => { if (e.data?.type === 'goto' && (e.data.i !== i || e.data.step !== step)) location.hash = `#/${e.data.i + 1}${e.data.step ? '/' + e.data.step : ''}` }
    chan.addEventListener('message', f)
    return () => chan.removeEventListener('message', f)
  }, [i, step])
  const openPresenter = () => window.open(`${location.pathname}#/presenter/${i + 1}`, 'hhc-presenter', 'width=1400,height=860')
  useKeys({
    ArrowRight: next, ' ': next, PageDown: next, ArrowDown: next, Enter: next,
    ArrowLeft: prev, PageUp: prev, ArrowUp: prev, Backspace: prev,
    Home: () => go(0), End: () => go(N - 1),
    f: fullscreen, F: fullscreen, n: () => setNotes((v) => !v), N: () => setNotes((v) => !v),
    g: () => (location.hash = `#/grid/${i + 1}`), G: () => (location.hash = `#/grid/${i + 1}`),
    p: openPresenter, P: openPresenter,
  })
  const s = SLIDES[i]
  const timed = SLIDES.filter((x) => !x.appendix)
  return (
    <div className="viewport" ref={vp} onClick={(e) => { if (e.target === vp.current) next() }}>
      {box.w > 0 && <Scaled w={box.w} h={box.h}><SlideView i={i} step={step} /></Scaled>}
      <div className="progress" style={{ width: `${((i + 1) / N) * 100}%` }} />
      {notes && (
        <div className="notes">
          <div className="meta">{i + 1}/{N} · {s.presenter ? P[s.presenter].name : 'Appendix'} · {s.seconds}s · click {step}/{s.steps}</div>
          {fill(s.script) || '—'}
        </div>
      )}
      <div className="hud">
        <button onClick={prev} title="Previous (←)">←</button>
        <button onClick={next} title="Next (→ / space)">→</button>
        <button onClick={() => (location.hash = `#/grid/${i + 1}`)} title="All slides (G)">grid</button>
        <button onClick={() => setNotes((v) => !v)} title="Speaker notes (N)">notes</button>
        <button onClick={openPresenter} title="Presenter view (P)">presenter</button>
        <button onClick={fullscreen} title="Fullscreen (F)">full</button>
        <a href="./deck.pdf" target="_blank" rel="noreferrer" title="Download PDF">pdf</a>
      </div>
    </div>
  )
}

// ---------- grid ----------
function Thumb({ i, w }) {
  return (
    <div className="mini" style={{ width: w, height: (w * 9) / 16 }}>
      <Scaled w={w} h={(w * 9) / 16}><SlideView i={i} step={99} print /></Scaled>
    </div>
  )
}
function GridView() {
  const ref = useRef(null)
  const box = useBox(ref)
  const cols = Math.max(1, Math.floor((box.w + 14) / 314))
  const w = cols ? (box.w - 14 * (cols - 1)) / cols : 300
  useKeys({ Escape: () => history.back(), g: () => history.back() })
  return (
    <div className="grid-view">
      <header><h2>{facts.meta.title}</h2><span>{N} slides · click to open · Esc to return</span></header>
      <div ref={ref}>
        {box.w > 0 && SECTIONS.map((sec) => {
          const items = SLIDES.map((s, i) => ({ s, i })).filter((x) => x.s.section === sec.id)
          return (
            <div key={sec.id}>
              <div className="grid-sec">{sec.n} · {sec.title}{sec.presenter ? ' · ' + P[sec.presenter].name : ''}</div>
              <div className="thumbs" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
                {items.map(({ s, i }) => (
                  <div className="thumb" key={s.id} onClick={() => (location.hash = `#/${i + 1}`)}>
                    <Thumb i={i} w={w} />
                    <div className="cap"><span>{String(i + 1).padStart(2, '0')}</span><span>{s.headline}</span></div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ---------- presenter ----------
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
function Presenter({ start }) {
  const [pos, setPos] = useState({ i: start, step: 0 })
  const [t0, setT0] = useState(null)
  const [now, setNow] = useState(Date.now())
  const cur = useRef(null), nxt = useRef(null)
  const cb = useBox(cur), nb = useBox(nxt)
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(id) }, [])
  useEffect(() => {
    if (!chan) return
    const f = (e) => { if (e.data?.type === 'goto') setPos({ i: e.data.i, step: e.data.step }) }
    chan.addEventListener('message', f)
    return () => chan.removeEventListener('message', f)
  }, [])
  const go = (i, step = 0) => {
    i = clamp(i); step = Math.max(0, Math.min(SLIDES[i].steps, step))
    setPos({ i, step }); chan?.postMessage({ type: 'goto', i, step })
    if (t0 == null) setT0(Date.now())
  }
  const { i, step } = pos
  const next = () => (step < SLIDES[i].steps ? go(i, step + 1) : go(i + 1, 0))
  const prev = () => (step > 0 ? go(i, step - 1) : i > 0 && go(i - 1, SLIDES[i - 1].steps))
  useKeys({ ArrowRight: next, ' ': next, PageDown: next, ArrowDown: next, ArrowLeft: prev, PageUp: prev, ArrowUp: prev, Home: () => go(0), End: () => go(N - 1) })
  const s = SLIDES[i]
  const el = t0 ? (now - t0) / 1000 : 0
  // where we "should" be: planned seconds before this slide
  const planned = SLIDES.slice(0, i).reduce((a, x) => a + (x.seconds || 0), 0)
  const total = SLIDES.reduce((a, x) => a + (x.seconds || 0), 0)
  const delta = el - planned
  return (
    <div className="presenter">
      <div className="top">
        <span>Slide <b style={{ color: '#fff' }}>{i + 1}</b>/{N} · click {step}/{s.steps} · {s.presenter ? P[s.presenter].name : 'Appendix'}</span>
        <span className="stat">
          <span>slide budget <b>{s.seconds}s</b></span>
          <span>planned at <b>{mmss(planned)}</b></span>
          <span>{t0 ? (delta > 0 ? `behind ${mmss(delta)}` : `ahead ${mmss(-delta)}`) : 'timer starts on first move'}</span>
        </span>
        <span className={`timer ${el > facts.meta.timeLimitSec ? 'over' : ''}`}>{mmss(el)} <span style={{ fontSize: 16, color: '#888' }}>/ {mmss(total)}</span></span>
      </div>
      <div className="col">
        <div className="lbl">Current</div>
        <div ref={cur} style={{ flex: '0 0 auto', aspectRatio: '16/9', width: '100%' }}>{cb.w > 0 && <Scaled w={cb.w} h={cb.h}><SlideView i={i} step={step} /></Scaled>}</div>
        <div className="btns">
          <button onClick={prev}>← prev</button><button onClick={next}>next →</button>
          <button onClick={() => setT0(Date.now())}>reset timer</button>
          <button onClick={() => setT0(null)}>stop timer</button>
        </div>
      </div>
      <div className="col">
        <div className="lbl">Next · {SLIDES[i + 1]?.headline || 'end'}</div>
        <div ref={nxt} style={{ aspectRatio: '16/9', width: '100%' }}>{nb.w > 0 && i + 1 < N && <Scaled w={nb.w} h={nb.h}><SlideView i={i + 1} step={0} /></Scaled>}</div>
        <div className="lbl">Script</div>
        <div className="script">{fill(s.script) || '—'}</div>
      </div>
    </div>
  )
}

// ---------- print (all slides, every click shown) ----------
function PrintView() {
  return (
    <div className="print-root">
      {SLIDES.map((s, i) => (
        <div className="print-page" key={s.id}>
          <div className="stage"><SlideView i={i} step={99} print /></div>
        </div>
      ))}
    </div>
  )
}
