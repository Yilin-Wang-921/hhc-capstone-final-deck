"""Screenshot every slide (final click state) and report overflow / clipped text.
Usage: python3 scripts/shoot.py [base_url] [outdir] [--laptop]
"""
import json, sys, os
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'http://localhost:4173/'
out = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith('--') else 'shots'
laptop = '--laptop' in sys.argv
os.makedirs(out, exist_ok=True)
slides = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'script.json')))['slides']

# text that spills past the stage, or out of its own box
CHECK = r"""
() => {
  const stage = document.querySelector('.stage .slide') || document.querySelector('.slide');
  const S = stage.getBoundingClientRect();
  const k = S.width / 1920;
  const bad = [];
  const els = stage.querySelectorAll('*');
  for (const el of els) {
    if (el.closest('.rv.off')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const t = (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) || el.tagName === 'text';
    if (!t) continue;
    const pad = 2 * k;
    if (r.left < S.left - pad || r.right > S.right + pad || r.top < S.top - pad || r.bottom > S.bottom + pad)
      bad.push('offstage: ' + (el.textContent || '').trim().slice(0, 50));
    if (el.tagName !== 'text' && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible' && el.clientWidth)
      bad.push('clipped-x: ' + (el.textContent || '').trim().slice(0, 50));
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 19.5 && !el.closest('svg')) bad.push(`small ${fs}px: ` + (el.textContent || '').trim().slice(0, 40));
    if (el.tagName === 'text' && parseFloat(el.getAttribute('font-size') || 99) < 19.5) bad.push('small svg: ' + el.textContent.slice(0, 40));
  }
  // footer overlap with body content
  const foot = stage.querySelector('.footer'), body = stage.querySelector('.body');
  if (foot && body) {
    const fr = foot.getBoundingClientRect();
    for (const el of body.querySelectorAll('*')) {
      if (el.closest('.rv.off')) continue;
      const r = el.getBoundingClientRect();
      if (r.height && r.width && r.bottom > fr.top + 3 && r.top < fr.top && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
        bad.push('over-footer: ' + el.textContent.trim().slice(0, 40));
    }
  }
  return [...new Set(bad)].slice(0, 8);
}
"""

sizes = [(1920, 1080)] + ([(1366, 768), (1440, 900), (1280, 800)] if laptop else [])
problems = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for (w, h) in sizes:
        pg = b.new_page(viewport={'width': w, 'height': h})
        for i, s in enumerate(slides):
            pg.goto(f"{base}#/{i + 1}/{s['steps']}")
            pg.wait_for_timeout(700 if i == 0 else 450)
            if w == 1920:
                pg.screenshot(path=f"{out}/{i + 1:02d}-{s['id']}.png")
            bad = pg.evaluate(CHECK)
            if bad:
                problems[f"{w}x{h} {i + 1:02d} {s['id']}"] = bad
        pg.close()
    b.close()
print(json.dumps(problems, indent=1) if problems else 'no layout problems')
