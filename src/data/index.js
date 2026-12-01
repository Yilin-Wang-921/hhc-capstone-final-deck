import facts from './facts.json'
import script from './script.json'
export { facts }
export const F = facts.f
export const P = facts.presenters
export const SECTIONS = script.sections
export const SLIDES = script.slides
export const sectionOf = (id) => SECTIONS.find((s) => s.id === id)
// fill {{key}} placeholders from facts.f
export const fill = (t) => (t || '').replace(/\{\{(\w+)\}\}/g, (_, k) => (F[k] ? F[k].label : `[missing:${k}]`))
export const src = (k) => facts.sourcesShort?.[k] || facts.sources[k] || k
// one colour per entity, used in every chart (colourblind-checked: crimson / ochre / slate / greys)
export const C = {
  ink: '#121212', ink2: '#1C1C1C', paper: '#F3EEE6', paper2: '#E8E1D6',
  accent: '#A6192E', accentSoft: '#C9566A', grey: '#8B8680', grey2: '#B9B2A8', line: 'rgba(0,0,0,.12)', lineDark: 'rgba(255,255,255,.14)',
  ochre: '#C9962E', slate: '#4A6B8A',
}
export const ENTITY = {
  hhc: C.accent, fp: C.ochre, mc: C.slate,
  bigquery: C.slate, azure: C.ochre, postgres: C.grey, aws: C.grey2, snowflake: '#6E6A65', other: C.grey,
  powerbi: C.ochre, looker: C.slate,
  FY25: C.grey2, FY26: C.accent,
}
