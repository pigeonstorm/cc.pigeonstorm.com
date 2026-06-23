# KiteCC — Corpus Christi Kiteboarding & Wing Foil Spots

A static site for finding kiteboarding, wing-foil and kite-foil spots around
Corpus Christi, Texas — filter by wind direction, spot type, difficulty and
discipline, and see the matching spots on an interactive map. Pure static site —
HTML5 + vanilla CSS + vanilla JS, no build step, no backend.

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

- **Custom filtering** — four dimensions, each multi-select:
  - **Wind direction** — an interactive 8-point wind-rose compass (N/NE/E/SE/S/SW/W/NW)
    inside the filter grid; click a sector to keep only the spots that fire on that
    wind. Active sectors light up bright yellow.
  - **Spot Type:** flat-water, bay, beach
  - **Difficulty:** beginner, intermediate, advanced
  - **Discipline:** kitesurf twintip, wing foil, kite foil
  - Semantics: **OR within a dimension, AND across dimensions.** An empty dimension
    imposes no constraint. Live count ("Showing X of Y spots"); a no-match state
    offers a one-click clear. The wind rose and the checkboxes share one filter
    state and stay in sync.
- **Interactive map** — the filtered spots are pinned on a pixelated Corpus Christi
  base map (70% opacity); labels stay crisp, the selected spot's pin is highlighted,
  and clicking a pin opens that spot's details.
- **Spot list + details** — the filtered spots list below the map; pick one to see
  description, conditions, disciplines, and clickable nearby spots.
- **Filter controls** — **Apply Filters**, **Reset** (restores the first-visit
  defaults: all spot types + Beginner + Kitesurf Twintip), and **Clear All Filters**
  (empties everything).
- **Persistence** — active filters persist in `localStorage` (toggle "Remember
  filters on reload" in the ⚙ settings panel to disable).
- **Responsive** — filters collapse 4→2 columns ≤1024px and 1 column ≤480px; the
  spot list + details stack ≤1024px; no horizontal overflow at 375px.
- **Visual style** — dark violet-black canvas, JetBrains Mono headers/eyebrows,
  iris→cyan gradient accents, bright-yellow selection (inspired by omp.sh).
- **Accessible** — ARIA labels on controls, keyboard operable, honors
  `prefers-reduced-motion`.

## Project layout

```
cc.pigeonstorm.com/
├── index.html          single page: header, filters (+ wind compass), map, spot list + details, footer
├── CNAME               custom domain for GitHub Pages (cc.pigeonstorm.com)
├── robots.txt          / sitemap.xml — SEO basics
├── favicon.svg         brand mark (yellow pin)
├── css/
│   ├── style.css       region-scoped styles, omp.sh-style dark/mono/gradient theme + wind rose
│   └── responsive.css  breakpoint overrides (1024 / 768 / 480)
├── js/
│   ├── data.js         window.SPOTS — the canonical spot data the UI reads (incl. lat/lon)
│   ├── utils.js        DOM + localStorage helpers (window.KCUtil)
│   ├── filters.js      filter engine (window.KCFilters): applyFilters / toggle / defaultState
│   ├── map.js          window.KCMap — pins filtered spots on the base map overlay
│   └── app.js          wiring: filter state, persistence, spot list, details, map, wind rose
├── images/
│   ├── cc-map-base.png base Corpus Christi map (pins overlaid by map.js)
│   ├── hero-bg.jpg     hero / OG image
│   └── spots/          per-spot photos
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

## Deploy — cc.pigeonstorm.com

The site is fully static (no build step); any static host works. A `CNAME` file
(`cc.pigeonstorm.com`), `robots.txt`, and `sitemap.xml` are already committed.
Pick one host:

### GitHub Pages (matches the committed CNAME)
1. Push this repo; in **Settings → Pages**, serve from the default branch root.
2. The committed `CNAME` already sets the custom domain to `cc.pigeonstorm.com`.
3. Create a DNS **CNAME** record for `cc` → `<user>.github.io`. Enable "Enforce HTTPS".

### Netlify (drag-and-drop or CLI)
```bash
npm i -g netlify-cli
netlify deploy --dir . --prod
```
Then in the Netlify dashboard add the custom domain `cc.pigeonstorm.com` and point a
DNS **CNAME** record for `cc` at the Netlify site (`<your-site>.netlify.app`).
Netlify provisions HTTPS automatically. (Remove `CNAME` if Netlify objects — it's
only required by GitHub Pages.)

### Vercel
```bash
npm i -g vercel
vercel --prod
```
Add `cc.pigeonstorm.com` under the project's Domains, then create the DNS record
Vercel shows (CNAME to `cname.vercel-dns.com`). HTTPS is automatic.

### Self-hosted (nginx)
Serve the directory as static files and terminate TLS with Let's Encrypt:
```nginx
server {
  listen 443 ssl;
  server_name cc.pigeonstorm.com;
  root /var/www/cc.pigeonstorm.com;
  index index.html;
  # ssl_certificate / ssl_certificate_key via certbot
}
```
```bash
sudo certbot --nginx -d cc.pigeonstorm.com
```

In every case: create the `cc` DNS record in the `pigeonstorm.com` zone, then let
the host issue the certificate. After going live, update `og:image`/`canonical` in
`index.html` only if the final URL differs from `https://cc.pigeonstorm.com/`.
