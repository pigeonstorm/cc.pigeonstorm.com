# KiteCC — Corpus Christi Kiteboarding & Wing Foil Spots

A mesmerizing, auto-rotating slideshow showcasing kiteboarding and wing-foil spots
around Corpus Christi, Texas, with custom multi-dimension filtering. Pure static
site — HTML5 + vanilla CSS3 + vanilla JS, no build step, no backend.

## Run locally

The data is inlined in `js/data.js` (`window.SPOTS`), so the site works from the
filesystem with **no server required**:

```bash
open index.html          # macOS — opens via file://
```

Or serve over HTTP if you prefer (also fine):

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
# or
npx http-server .
```

## Features

- **Auto-rotating carousel** — advances every N seconds (default 5; configurable
  2–10s via the floating ⚙ settings panel). Pauses on hover and on manual
  navigation, resuming after 10s of inactivity.
- **Custom filtering** — five dimensions, each multi-select:
  - **Wind direction** — an interactive 8-point wind-rose chart (N/NE/E/SE/S/SW/W/NW);
    click a sector to keep only the spots that fire on that wind. Active sectors
    light up in the accent gradient.
  - **Discipline:** kitesurf twintip (shallow), wing foil, kite foil
  - **Spot Type:** flat-water, bay, beach
  - **Difficulty:** beginner, intermediate, advanced
  - **Season:** spring, summer, fall, winter, year-round
  - Semantics: **OR within a dimension, AND across dimensions.** An empty
    dimension imposes no constraint. Live count ("Showing X of Y spots"); a
    no-match state offers a one-click clear. The wind rose and the checkboxes
    share one filter state and stay in sync.
- **Keyboard navigation** — ← / → change slides, Space toggles play/pause, Esc pauses;
  rose sectors are focusable and toggle on Enter/Space.
- **Persistence** — active filters (including wind directions) and settings persist in
  `localStorage` (toggle "Remember filters on reload" in the settings panel to disable;
  disabling clears the stored filters).
- **Responsive** — four-column filters collapse to two ≤1024px and one ≤480px; the
  wind rose stacks and centers ≤768px; details panel stacks ≤1024px; no horizontal
  overflow at 375px.
- **Visual style** — dark violet-black canvas, Fraunces serif display with a
  magenta→iris→cyan gradient accent, JetBrains Mono eyebrows (inspired by omp.sh).
- **Accessible** — ARIA labels on controls, keyboard operable, honors
  `prefers-reduced-motion`.

## Project layout

```
kitecc.pigeonstorm.com/
├── index.html          SPA shell — 5 regions: header, filters, carousel, details, footer
├── css/
│   ├── style.css       region-scoped styles, omp.sh-style dark/serif/gradient theme + wind rose
│   └── responsive.css  breakpoint overrides (1024 / 768 / 480)
├── js/
│   ├── data.js         window.SPOTS — the canonical spot data the UI reads
│   ├── utils.js        DOM + localStorage helpers (window.KCUtil)
│   ├── filters.js      filter engine (window.KCFilters): applyFilters / toggle / matches
│   ├── slideshow.js    Carousel class (window.KCCarousel): rotation, nav, thumbnails
│   └── app.js          wiring: filter state, persistence, details render, keyboard, settings
└── data/
    └── spots.json      same data as js/data.js, kept as the human-editable reference
```

## Editing spots

Spot content is **curated**, derived from kiteboarding.com's Corpus Christi
write-up and local operators (the source page is editorial prose, not structured
data, so there is no automated scraper).

To add or edit a spot, update **both** `js/data.js` (what the site reads) and
`data/spots.json` (the reference copy), keeping them identical. Each spot needs:

```js
{
  id: "unique-slug",
  name: "Display Name",
  location: "City, ST",
  spotType: ["flat-water" | "bay" | "beach" | "wingfoiling" | "kiteboarding", ...],
  difficulty: "beginner" | "intermediate" | "advanced",
  description: "Prose shown in the details panel.",
  conditions: { wind: "...", season: "...", waterType: "...", depth: "..." },
  seasonTags: ["spring","summer","fall","winter","year-round"],  // drives season filter
  windDirections: ["N"|"NE"|"E"|"SE"|"S"|"SW"|"W"|"NW", ...],     // drives the wind-rose filter
  disciplines: ["twintip-shallow"|"wing-foil"|"kite-foil", ...],  // drives the discipline filter
  images: ["images/spots/<id>.jpg"],  // first entry = slide + thumbnail photo (gradient tint applied on top)
  tips: ["...", "..."],
  nearby: ["Other Spot Name", ...]
}
```

`seasonTags` is what the season filter matches against — set it explicitly. Convention:
- A May–Sep thermal-season spot → `["spring","summer","fall"]`
- A year-round spot → `["spring","summer","fall","winter","year-round"]`

`windDirections` lists the compass points that produce rideable wind at the spot;
the wind-rose filter matches against it. Use the 8-point set
`N NE E SE S SW W NW` (Corpus Christi's prevalent thermal is SE).

`disciplines` lists the sports that work at the spot and drives the discipline filter:
- `twintip-shallow` — kitesurf twintip in shallow water
- `wing-foil` — wing foiling
- `kite-foil` — kite foiling

> **Slide photos:** each spot's `images[0]` (and the hero `images/hero-bg.jpg`) is a
> Creative-Commons photo from Wikimedia Commons, displayed under a translucent
> magenta→cyan brand tint that keeps captions legible. To swap a photo, replace the
> file in `images/spots/` (or add a URL to the spot's `images` array) — the first
> entry is what renders. The slide/thumbnail backgrounds are set inline in
> `slideshow.js` (`_render`) so paths resolve relative to the page.
>
> **Image credits (CC, via Wikimedia Commons) — all authentic Corpus Christi / Texas Gulf Coast:**
> - Hero — *Whitecap Beach in Corpus Christi, Texas* by Matthew T Rader, CC BY-SA 4.0
> - Portland (Wildcat) — *Aerial Corpus Christi* by Simiprof, public domain
> - North Beach — *North Beach, Corpus Christi, TX* by Ted Gresham, CC BY 2.0
> - McGee Beach — *View from bridge, Corpus Christi, TX* by Ted Gresham, CC BY 2.0
> - Port Aransas — *Port Aransas / Mustang Island Beach* (panoramio), CC BY 3.0
> - Sunset Lake — *Mustang Island State Park beach, Nueces Co. TX* by William L. Farr, CC BY 4.0
>
> Spots without a dedicated photo fall back to the gradient card. Replace any file in
> `images/spots/` (keeping the `<id>.jpg` name) to use an exact on-location shot.

## Deploy

The site is fully static; any static host works. Pick one:

### Netlify (drag-and-drop or CLI)
```bash
npm i -g netlify-cli
netlify deploy --dir . --prod
```
Then in the Netlify dashboard add the custom domain `kitecc.pigeonstorm.com` and
point a DNS **CNAME** record for `kitecc` at the Netlify site
(`<your-site>.netlify.app`). Netlify provisions HTTPS automatically.

### Vercel
```bash
npm i -g vercel
vercel --prod
```
Add `kitecc.pigeonstorm.com` under the project's Domains, then create the DNS
record Vercel shows (CNAME to `cname.vercel-dns.com`). HTTPS is automatic.

### GitHub Pages
1. Push this directory to a repo; in **Settings → Pages**, serve from the default
   branch root.
2. Add a `CNAME` file containing `kitecc.pigeonstorm.com`.
3. Create a DNS **CNAME** for `kitecc` → `<user>.github.io`. Enable "Enforce HTTPS".

### Self-hosted (nginx)
Serve the directory as static files and terminate TLS with Let's Encrypt:
```nginx
server {
  listen 443 ssl;
  server_name kitecc.pigeonstorm.com;
  root /var/www/kitecc.pigeonstorm.com;
  index index.html;
  # ssl_certificate / ssl_certificate_key via certbot
}
```
```bash
sudo certbot --nginx -d kitecc.pigeonstorm.com
```

In every case: create the `kitecc` DNS record in the `pigeonstorm.com` zone, then
let the host issue the certificate.
