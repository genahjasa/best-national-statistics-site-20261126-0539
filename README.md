[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/genahjasa/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/genahjasa/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# StatNusa — Portal Statistik Nasional Indonesia

StatNusa is a national statistics site for Indonesia: population, economy, prices, labour, welfare, and regions — official Badan Pusat Statistik (BPS) figures for 2019–2024, with the source and year on every number. It runs entirely offline from static files, on desktop and on a phone, with no build step and no network request.

## What is inside

- **Home** — headline indicators (population 281.6 million, GDP growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 9.03%, HDI 75.02), a switchable chart (GDP growth / population / inflation, line or bar), the 2024 trade surplus, and the latest official releases.
- **Penduduk** — population 2019–2024, age structure, and the ten largest provinces.
- **Ekonomi** — GDP growth, GDP by field of business, GDP per capita, and the 2019–2024 trade table.
- **Harga** — annual and monthly 2024 inflation, with a short guide to reading the figures.
- **Tenaga Kerja** — unemployment and labour-force participation, plus August 2024 key numbers.
- **Kesejahteraan** — poverty, HDI, and the Gini ratio.
- **Daerah** — a searchable, sortable table of the ten largest provinces, with density computed from BPS areas.
- **Metodologi** — the full list of BPS publications behind every figure.

Every control does something: chart metric and line/bar switches, a province search box, sortable table columns, and a light/dark theme toggle. Charts are hand-built SVG; there are no libraries, no raster images inside `app/`, and no external requests.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## Files

- `app/index.html` — page shell: header, navigation, footer
- `app/style.css` — the whole design (light and dark themes)
- `app/data.js` — every statistic, with source and year
- `app/charts.js` — SVG line, bar, donut, and ranking-bar builders
- `app/views.js` — one renderer per page
- `app/main.js` — hash router, state, and control wiring
- `main.ts` — the make.fun entrypoint
- `serve.ts` — tiny local static server for development
- `screenshots/` — real renders of the site running (see `shots.json`):
  `1-beranda.jpg` (home, desktop), `2-ekonomi.jpg` (economy, desktop),
  `3-penduduk.jpg` (population, desktop), `4-beranda-ponsel.jpg` (home, phone 390×844)

## Data

All figures come from Badan Pusat Statistik (BPS) publications: Statistik Indonesia 2025, Berita Resmi Statistik, Proyeksi Penduduk 2020–2050, Sakernas Agustus 2024, Susenas Maret 2024, and Indeks Pembangunan Manusia 2024. StatNusa is not an official BPS site; it re-presents BPS figures for easy browsing.

---

<sub>Entered on [make.fun](https://make.fun/?ref=maqpwds7&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
