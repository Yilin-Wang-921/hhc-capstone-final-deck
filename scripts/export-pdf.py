"""Export every slide (all clicks shown) to public/deck.pdf from the #/print route.
Usage: python3 scripts/export-pdf.py [base_url] [out]"""
import sys
from playwright.sync_api import sync_playwright
base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
out = sys.argv[2] if len(sys.argv) > 2 else 'public/deck.pdf'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.goto(base + '#/print'); pg.wait_for_timeout(2500)
    pg.pdf(path=out, width='1920px', height='1080px', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
    b.close()
print('wrote', out)
