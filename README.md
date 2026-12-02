# HHC Capstone · Final Presentation Deck

An interactive presentation deck for **Data Warehouse & Reporting Workflow Redesign**, the Senator John Heinz History Center capstone (Carnegie Mellon Heinz College, December 2026). It is built with React and Vite.

**Presenters:** Yilin Wang · Cindy Jiang · Shentong Rao · Sneha Saravanan · Shirley Leung. The talk runs 30 minutes, with about 5:45 per presenter.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # timing + data checks
npm run build      # static site in dist/
```

## Presenting

| Key | Action |
|---|---|
| → · Space · PageDown | next click / slide |
| ← · PageUp | back |
| F | fullscreen |
| P | presenter view: opens a second window with the current and next slide, script and timer, kept in sync |
| N | speaker notes overlay |
| G | grid of all slides |
| Home / End | first / last slide |

**Links:**
- `#/12` opens slide 12, and `#/12/2` opens slide 12 at its second click.
- `#/presenter` opens the presenter view, `#/grid` the slide grid, and `#/print` the print layout.

## Where things live

- **`src/data/facts.json`**: every number in the deck, each with its source. Edit numbers here only.
- **`src/data/script.json`**: slide order, presenter, seconds, number of clicks, headline and speaker script. `{{key}}` in a script pulls `facts.f.key`.
- **`src/slides/*.jsx`**: one file per section; `src/slides/index.jsx` maps slide ids to components.
- **`src/engine/`**: the stage scaling, reveal steps, navigation, presenter sync (BroadcastChannel), grid and print views.
- **`public/img/`**: HHC photos (graded), the Power BI screenshot and the still of the Looker demo (`looker-poster.jpg`, used in the grid and PDF).
- **`public/video/looker-demo.mp4`**: Looker Studio recording. It plays muted and on a loop as soon as its slide opens.
- **`public/deck.pdf`**: PDF export of every slide with all clicks shown.

## Checks and exports

```bash
npm run build && npx vite preview --port 4173 &
node scripts/check-timing.mjs                          # total ≤ 30:00, each presenter within 0:30 of their share
python3 scripts/shoot.py http://localhost:4173/ shots --laptop   # screenshots + overflow / clipping / min-font check
python3 scripts/export-pdf.py                           # writes public/deck.pdf
```

## Placeholders still open

- Power BI attendance page screenshot (the location slide currently shows a live mock built from ACME averages).
- Shopify figures are mock data until HHC shares store credentials.

## Deploying (Cloudflare Pages)

**Live deck:** https://hhc-capstone-final-deck.pages.dev  (PDF: https://hhc-capstone-final-deck.pages.dev/deck.pdf)

The repo stays private. Cloudflare Pages is connected to it with these settings:

- Project: `hhc-capstone-final-deck`; production branch: `main` (other branches get preview links)
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION = 22`

Every push to `main` redeploys. To edit, invite teammates as collaborators on the GitHub repo.
