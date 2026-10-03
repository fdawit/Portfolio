# Filmon Dawit — Portfolio

Static portfolio site: transportation, urban planning, GIS and data analysis reports on Seattle and King County.

No build step or framework. Every page is plain HTML that shares one stylesheet and one small script, so it can be hosted anywhere that serves static files (GitHub Pages, Netlify, etc.).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: intro, featured report, all reports, about, contact |
| `reports.html` | Report archive, filterable by topic (`reports.html?topic=GIS`) |
| `about.html` | Bio, skills, experience, education |
| `report-transit-access.html` | Affordable Housing and Access to Opportunity in Seattle |
| `report-housing-growth.html` | Where Housing Growth Actually Concentrates |
| `report-rent-burden.html` | Priced Out: COVID-Era Black Rent Burden and Displacement Risk |
| `report-sea-level-rise.html` | Sea-Level Rise Exposure in Seattle’s Residential Zones, 2100 |
| `report-foreign-born.html` | Spatial Clusters of Foreign-Born Residents in King County |
| `404.html` | Not-found page (GitHub Pages serves it automatically) |

## Assets

```
assets/
  css/site.css     shared styles: self-hosted fonts, hover states, tables, filters, lightbox, print
  js/site.js       optional enhancements: report filter, table-of-contents highlighting, figure lightbox
  fonts/           Hanken Grotesk, Newsreader, IBM Plex Mono (latin subsets, woff2)
  img/             report figures, cover images, portrait, favicon
  pdf/             résumé and the original report PDFs (see below)
```

Without JavaScript, every page still works: all reports are listed, and figure images open as plain links.

### PDFs to add

The pages link to these files, but they were not part of the design export. Drop them into `assets/pdf/` with exactly these names:

- `Filmon-Dawit-Resume.pdf`
- `Dawit_Affordable-Housing-Transit-Access.pdf`
- `Dawit_Seattle-Housing-Growth.pdf`
- `Dawit_Black-Rent-Burden-Seattle.pdf`
- `Dawit_Sea-Level-Rise-Seattle.pdf`
- `Dawit_Foreign-Born-Clusters-King-County.pdf`

## Running locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing on GitHub Pages

Settings → Pages → Source: *Deploy from a branch*, then pick the branch and the `/ (root)` folder. The empty `.nojekyll` file tells Pages to serve the files as they are.

## Editing

- Shared header, contact band and footer are repeated in each page. If you change a link there (for example the email address), use find-and-replace across `*.html`.
- Adding a report: copy one of the `report-*.html` pages, then add a card for it in `index.html` (Reports section), a row in `reports.html` (put its topics in `data-tags`, separated by `|`), and a link in the "Selected work" list in `about.html`.
