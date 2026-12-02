// Timing + integrity checks: total within the slot, presenters balanced, every timed slide scripted, all {{facts}} resolve.
import { readFileSync } from 'fs'
const facts = JSON.parse(readFileSync(new URL('../src/data/facts.json', import.meta.url)))
const { slides, sections } = JSON.parse(readFileSync(new URL('../src/data/script.json', import.meta.url)))
let fail = 0
const err = (m) => { console.log('✗ ' + m); fail++ }
const ok = (m) => console.log('✓ ' + m)
const timed = slides.filter((s) => !s.appendix && s.id !== 'qa')
const total = timed.reduce((a, s) => a + s.seconds, 0)
const mm = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
total <= facts.meta.timeLimitSec ? ok(`total ${mm(total)} within ${mm(facts.meta.timeLimitSec)} limit`) : err(`total ${mm(total)} exceeds limit`)
Math.abs(total - facts.meta.targetSec) <= 60 && total <= facts.meta.timeLimitSec ? ok(`total within 1:00 of target ${mm(facts.meta.targetSec)}`) : err(`total ${mm(total)} is far from target ${mm(facts.meta.targetSec)}`)
const by = {}
for (const s of timed) by[s.presenter] = (by[s.presenter] || 0) + s.seconds
const share = facts.meta.targetSec / Object.keys(by).length
for (const [p, t] of Object.entries(by)) Math.abs(t - share) <= 30 ? ok(`${facts.presenters[p].name}: ${mm(t)} (share ${mm(Math.round(share))})`) : err(`${facts.presenters[p].name}: ${mm(t)} off share ${mm(Math.round(share))} by >0:30`)
for (const s of timed) {
  if (!s.script?.trim()) err(`${s.id}: no script`)
  for (const [, k] of s.script.matchAll(/\{\{(\w+)\}\}/g)) if (!facts.f[k]) err(`${s.id}: unknown fact {{${k}}}`)
}
const secIds = new Set(sections.map((x) => x.id))
for (const s of slides) if (!secIds.has(s.section)) err(`${s.id}: unknown section`)
console.log(fail ? `\n${fail} problem(s)` : '\nall checks passed')
process.exit(fail ? 1 : 0)
