// View renderers for StatNusa. Each view is a function of the shared
// state (chart choice, table sort and search) returning an HTML string.
// Figures come from app/data.js; charts from app/charts.js. Nothing here
// fetches anything: every number is already in the bundle.

import {
  AGE_2024, GDP_GROWTH, GDP_NOMINAL, GDP_PER_CAPITA, GINI, HDI, HEADLINES,
  INFLATION, INFLATION_MONTHLY_2024, LABOUR_2024, META, PARTICIPATION, POPULATION,
  POVERTY, PROVINCES, RELEASES, SECTORS_2024, SOURCES, TRADE, UNEMPLOYMENT,
} from './data.js';
import { barChart, donutChart, lineChart, rankBars } from './charts.js';

function idNum(value, decimals = 1) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function sourceNote(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function sectionHead(kicker, title, sub) {
  return `<div class="section-head"><p class="kicker">${kicker}</p><h2>${title}</h2>${sub ? `<p class="lede">${sub}</p>` : ''}</div>`;
}

function kpiCard(item) {
  return `<a class="kpi" href="${item.href}"><span class="kpi-label">${item.label} <em>· ${item.en}</em></span>` +
    `<strong class="kpi-value">${item.value}</strong><span class="kpi-sub">${item.sub}</span>` +
    `<span class="kpi-source">${item.source}</span></a>`;
}

function releaseList(items) {
  return `<ul class="releases">${items
    .map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-tag">${r.tag}</span><span class="rel-title">${r.title}</span></li>`)
    .join('')}</ul>`;
}

function dataTable(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function chartCard(title, sub, inner, controls = '') {
  return `<section class="card chart-card"><div class="card-head"><div><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ''}</div>` +
    `${controls ? `<div class="controls">${controls}</div>` : ''}</div>${inner}</section>`;
}

function toggleButtons(group, options, current) {
  return options
    .map((o) => `<button type="button" data-action="set-${group}" data-value="${o.value}" class="${o.value === current ? 'active' : ''}" aria-pressed="${o.value === current}">${o.label}</button>`)
    .join('');
}

// ---------------------------------------------------------------- home
const HOME_CHARTS = {
  growth: { title: 'Pertumbuhan ekonomi', unit: '%', series: GDP_GROWTH, decimals: 2, note: 'PDB harga konstan, % y-on-y. Sumber: BPS, Berita Resmi Statistik.' },
  population: { title: 'Jumlah penduduk', unit: ' jt', series: POPULATION, decimals: 1, note: 'Juta jiwa, pertengahan tahun. Sumber: BPS, Proyeksi Penduduk 2020–2050.' },
  inflation: { title: 'Inflasi (Desember, y-on-y)', unit: '%', series: INFLATION, decimals: 2, note: 'Indeks Harga Konsumen, Desember y-on-y. Sumber: BPS, Berita Resmi Statistik.' },
};

export function viewHome(state) {
  const chart = HOME_CHARTS[state.homeChart] ?? HOME_CHARTS.growth;
  const latest = TRADE[TRADE.length - 1];
  const surplus = latest.exports - latest.imports;
  return `
  <section class="hero">
    <div class="hero-text">
      <p class="kicker">Portal Statistik Nasional · Indonesia</p>
      <h1>Angka Indonesia,<br>dalam satu tempat.</h1>
      <p class="lede">Penduduk, ekonomi, harga, tenaga kerja, dan kesejahteraan — angka resmi
      Badan Pusat Statistik (BPS) 2019–2024, dengan sumber dan tahun pada setiap angka.</p>
      <p class="hero-links"><a class="btn" href="#/ekonomi">Jelajahi ekonomi</a>
      <a class="btn ghost" href="#/daerah">Lihat menurut provinsi</a></p>
    </div>
    <div class="hero-facts">
      <div><strong>281,6 jt</strong><span>penduduk, 2024</span></div>
      <div><strong>38</strong><span>provinsi</span></div>
      <div><strong>6</strong><span>topik utama</span></div>
      <div><strong>2019–2024</strong><span>rentang data</span></div>
    </div>
  </section>

  <section class="kpi-grid" aria-label="Indikator utama">${HEADLINES.map(kpiCard).join('')}</section>

  ${chartCard(
    chart.title,
    'Pilih indikator untuk mengganti grafik. Angka terbaru selalu paling kanan.',
    state.homeChartType === 'bar'
      ? barChart(chart.series, { unit: chart.unit, decimals: chart.decimals })
      : lineChart(chart.series, { unit: chart.unit, decimals: chart.decimals }),
    toggleButtons('home-chart', [
      { value: 'growth', label: 'Pertumbuhan PDB' },
      { value: 'population', label: 'Penduduk' },
      { value: 'inflation', label: 'Inflasi' },
    ], state.homeChart) +
    toggleButtons('home-chart-type', [
      { value: 'line', label: 'Garis' },
      { value: 'bar', label: 'Batang' },
    ], state.homeChartType),
  )}
  ${sourceNote(chart.note)}

  <div class="two-col">
    <section class="card">
      <h3>Perdagangan luar negeri 2024</h3>
      <p class="big-stat">Surplus <strong>US$${idNum(surplus, 1)} miliar</strong></p>
      <p>Ekspor US$${idNum(latest.exports, 1)} miliar · Impor US$${idNum(latest.imports, 1)} miliar.
      Neraca perdagangan Indonesia surplus setiap tahun sejak 2020.</p>
      <p><a href="#/ekonomi">Selengkapnya di Ekonomi →</a></p>
      ${sourceNote('BPS, Statistik Indonesia 2025.')}
    </section>
    <section class="card">
      <h3>Rilis resmi terbaru</h3>
      ${releaseList(RELEASES.slice(0, 4))}
      <p><a href="#/metodologi">Daftar sumber dan metode →</a></p>
    </section>
  </div>

  <section class="card">
    <h3>Memulai</h3>
    <p>Tiap halaman membahas satu topik: <a href="#/penduduk">Penduduk</a> ·
    <a href="#/ekonomi">Ekonomi</a> · <a href="#/harga">Harga</a> ·
    <a href="#/tenaga-kerja">Tenaga Kerja</a> · <a href="#/kesejahteraan">Kesejahteraan</a> ·
    <a href="#/daerah">Daerah</a>. Semua angka dapat dibaca di layar ponsel maupun desktop,
    dan situs ini berjalan tanpa koneksi internet.</p>
  </section>`;
}

// ------------------------------------------------------------ population
export function viewPopulation(state) {
  const chart = state.popChartType === 'bar'
    ? barChart(POPULATION, { unit: ' jt', decimals: 1 })
    : lineChart(POPULATION, { unit: ' jt', decimals: 1 });
  return `
  ${sectionHead('Penduduk · Population', 'Penduduk Indonesia', 'Jumlah penduduk tumbuh sekitar 1 persen per tahun. Pulau Jawa masih menjadi rumah bagi lebih dari separuh penduduk.')}
  ${chartCard(
    'Jumlah penduduk 2019–2024',
    'Juta jiwa, pertengahan tahun. Grafik garis memakai sumbu yang dimulai di bawah nilai terkecil agar trennya terbaca.',
    chart,
    toggleButtons('pop-chart-type', [
      { value: 'line', label: 'Garis' },
      { value: 'bar', label: 'Batang' },
    ], state.popChartType),
  )}
  ${sourceNote('BPS, Proyeksi Penduduk Indonesia 2020–2050; 2020 adalah hasil Sensus Penduduk.')}
  <div class="two-col">
    <section class="card">
      <h3>Struktur umur 2024</h3>
      ${rankBars(AGE_2024.map((a) => ({ label: a.label, value: a.value })), { unit: '%', decimals: 1 })}
      <p>Indonesia masih dalam masa bonus demografi: hampir 7 dari 10 penduduk berusia produktif (15–64 tahun).</p>
      ${sourceNote('BPS, Proyeksi Penduduk 2020–2050.')}
    </section>
    <section class="card">
      <h3>Provinsi terpadat</h3>
      ${rankBars(PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop })), { unit: ' jt', decimals: 2 })}
      <p><a href="#/daerah">Tabel lengkap 10 provinsi terbesar →</a></p>
    </section>
  </div>
  ${dataTable(
    ['Tahun', 'Penduduk (juta jiwa)', 'Keterangan'],
    POPULATION.map((p) => [
      String(p.year),
      idNum(p.value, 2),
      p.year === 2020 ? 'Sensus Penduduk 2020' : 'Proyeksi pertengahan tahun',
    ]),
  )}
  ${sourceNote('BPS, Proyeksi Penduduk Indonesia 2020–2050.')}`;
}

// --------------------------------------------------------------- economy
export function viewEconomy() {
  return `
  ${sectionHead('Ekonomi · Economy', 'Ekonomi Indonesia', 'PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03 persen. Industri pengolahan tetap lapangan usaha terbesar.')}
  ${chartCard('Pertumbuhan ekonomi 2019–2024', 'PDB harga konstan, % y-on-y. Kontraksi 2020 adalah dampak pandemi COVID-19.', lineChart(GDP_GROWTH, { unit: '%', decimals: 2 }))}
  ${sourceNote('BPS, Berita Resmi Statistik.')}
  <div class="two-col">
    ${chartCard('PDB menurut lapangan usaha, 2024', 'Pangsa terhadap PDB harga berlaku.', donutChart(SECTORS_2024, { unit: '%' }))}
    <section class="card">
      <h3>PDB per kapita</h3>
      ${barChart(GDP_PER_CAPITA, { unit: '', decimals: 1 })}
      <p>PDB per kapita 2024 sebesar <strong>Rp78,6 juta</strong>, naik dari Rp59,1 juta pada 2019.</p>
      ${sourceNote('BPS, Statistik Indonesia 2025 (Rp juta).')}
    </section>
  </div>
  ${chartCard('PDB harga berlaku 2019–2024', 'Rp triliun.', barChart(GDP_NOMINAL, { unit: '', decimals: 0 }))}
  ${sourceNote('BPS, Statistik Indonesia 2025.')}
  <h3>Perdagangan barang 2019–2024</h3>
  ${dataTable(
    ['Tahun', 'Ekspor (US$ miliar)', 'Impor (US$ miliar)', 'Neraca (US$ miliar)'],
    TRADE.map((t) => [
      String(t.year),
      idNum(t.exports, 1),
      idNum(t.imports, 1),
      (t.exports - t.imports >= 0 ? '+' : '') + idNum(t.exports - t.imports, 1),
    ]),
  )}
  ${sourceNote('BPS, Statistik Indonesia 2025.')}`;
}

// ----------------------------------------------------------------- prices
export function viewPrices() {
  return `
  ${sectionHead('Harga · Prices', 'Harga dan inflasi', 'Inflasi 2024 sebesar 1,57 persen (Desember y-on-y) — terendah dalam enam tahun terakhir dan di dalam sasaran Bank Indonesia.')}
  ${chartCard('Inflasi tahunan 2019–2024', 'IHK, Desember y-on-y, %. Lonjakan 2022 mengikuti penyesuaian harga BBM bersubsidi.', lineChart(INFLATION, { unit: '%', decimals: 2 }))}
  ${sourceNote('BPS, Berita Resmi Statistik.')}
  ${chartCard('Inflasi bulanan 2024', 'IHK y-on-y per bulan, %. Inflasi mereda sepanjang 2024.', barChart(INFLATION_MONTHLY_2024, { unit: '%', decimals: 2 }))}
  ${sourceNote('BPS, Berita Resmi Statistik 2024.')}
  <section class="card">
    <h3>Membaca angka inflasi</h3>
    <p><strong>y-on-y</strong> membandingkan harga bulan ini dengan bulan yang sama tahun lalu.
    <strong>Inflasi inti</strong> mengukur harga di luar kelompok bergejolak (volatile food) dan harga yang diatur pemerintah (administered prices).
    Sasaran inflasi Bank Indonesia untuk 2024 adalah 2,5% ± 1%.</p>
  </section>`;
}

// ------------------------------------------------------------------ labour
export function viewLabour() {
  return `
  ${sectionHead('Tenaga Kerja · Labour', 'Tenaga kerja', 'Pengangguran terbuka Agustus 2024 sebesar 4,91 persen — terendah sejak 2019 — sementara partisipasi angkatan kerja mencapai 70,63 persen.')}
  <div class="two-col">
    ${chartCard('Pengangguran terbuka 2019–2024', 'TPT, Agustus, %.', lineChart(UNEMPLOYMENT, { unit: '%', decimals: 2 }))}
    ${chartCard('Partisipasi angkatan kerja 2019–2024', 'TPAK, Agustus, %.', lineChart(PARTICIPATION, { unit: '%', decimals: 2 }))}
  </div>
  ${sourceNote('BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus.')}
  <section class="card">
    <h3>Angka kunci Agustus 2024</h3>
    <dl class="facts">
      ${LABOUR_2024.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('')}
    </dl>
    ${sourceNote('BPS, Sakernas Agustus 2024. Angka dibulatkan.')}
  </section>`;
}

// ----------------------------------------------------------------- welfare
export function viewWelfare() {
  return `
  ${sectionHead('Kesejahteraan · Welfare', 'Kesejahteraan', 'Kemiskinan turun ke 9,03 persen pada Maret 2024, dan Indeks Pembangunan Manusia menembus 75,02 — kategori tinggi.')}
  <div class="two-col">
    ${chartCard('Penduduk miskin 2019–2024', '% penduduk, Maret. Kenaikan 2020–2021 adalah dampak pandemi.', lineChart(POVERTY, { unit: '%', decimals: 2 }))}
    ${chartCard('Indeks Pembangunan Manusia 2019–2024', 'IPM, skala 0–100.', lineChart(HDI, { decimals: 2 }))}
  </div>
  ${sourceNote('BPS, Susenas Maret (kemiskinan) dan publikasi IPM.')}
  ${chartCard('Rasio gini 2019–2024', 'Maret. Nilai 0 berarti pemerataan sempurna; 1 berarti ketimpangan sempurna.', barChart(GINI, { decimals: 3 }))}
  ${sourceNote('BPS, Susenas Maret.')}
  <section class="card">
    <h3>Apa artinya</h3>
    <p><strong>Kemiskinan 9,03%</strong> berarti sekitar 25,2 juta penduduk hidup di bawah garis kemiskinan Maret 2024
    (Rp582.932 per kapita per bulan). <strong>IPM 75,02</strong> disusun dari angka harapan hidup 74,15 tahun,
    rata-rata lama sekolah 9,04 tahun, dan pengeluaran riil per kapita Rp13,1 juta per tahun.</p>
    ${sourceNote('BPS, Susenas Maret 2024 dan Indeks Pembangunan Manusia 2024.')}
  </section>`;
}

// ----------------------------------------------------------------- regions
export function viewRegions(state) {
  const q = (state.regionQuery ?? '').toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = state.regionSort ?? 'pop';
  const dir = state.regionDir ?? -1;
  rows = [...rows].sort((a, b) => {
    if (key === 'name') return a.name.localeCompare(b.name, 'id') * dir;
    return (a[key] - b[key]) * dir;
  });
  const sortBtn = (k, label) => `<button type="button" data-action="sort-region" data-value="${k}" class="sort-btn ${key === k ? 'active' : ''}">${label}${key === k ? (dir === -1 ? ' ↓' : ' ↑') : ''}</button>`;
  return `
  ${sectionHead('Daerah · Regions', 'Provinsi', 'Sepuluh provinsi berpenduduk terbesar, 2024. Cari nama provinsi, atau urutkan tabel dengan menekan judul kolom.')}
  <section class="card">
    <label class="search-label" for="region-search">Cari provinsi</label>
    <input id="region-search" type="search" placeholder="mis. Jawa, Sumatera, Sulawesi…" value="${state.regionQuery ?? ''}" data-action="search-region" autocomplete="off">
    <div class="table-wrap"><table>
      <thead><tr>
        <th>${sortBtn('name', 'Provinsi')}</th>
        <th>${sortBtn('pop', 'Penduduk 2024 (juta)')}</th>
        <th>${sortBtn('area', 'Luas (km²)')}</th>
        <th>${sortBtn('density', 'Kepadatan (jiwa/km²)')}</th>
      </tr></thead>
      <tbody>${rows.length ? rows.map((p) => `<tr><td>${p.name}</td><td>${idNum(p.pop, 2)}</td><td>${p.area.toLocaleString('id-ID')}</td><td>${p.density.toLocaleString('id-ID')}</td></tr>`).join('') : '<tr><td colspan="4">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>'}</tbody>
    </table></div>
    ${sourceNote('BPS, Proyeksi Penduduk 2020–2050 dan luas wilayah. Kepadatan dihitung dari jumlah penduduk dibagi luas.')}
  </section>
  <section class="card">
    <h3>Sepuluh provinsi terbesar menurut penduduk</h3>
    ${rankBars(PROVINCES.map((p) => ({ label: p.name, value: p.pop })), { unit: ' jt', decimals: 2 })}
    <p>Jawa Barat, Jawa Timur, dan Jawa Tengah bersama-sama menampung sekitar 46 persen penduduk Indonesia.</p>
  </section>`;
}

// -------------------------------------------------------------- methodology
export function viewMethods() {
  return `
  ${sectionHead('Metodologi · Methods', 'Sumber dan metode', 'Setiap angka di situs ini berasal dari publikasi Badan Pusat Statistik (BPS). StatNusa bukan situs resmi BPS; situs ini menyajikan ulang angka-angka tersebut agar mudah dijelajahi.')}
  <section class="card">
    <h3>Daftar sumber</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Publikasi</th><th>Penerbit</th><th>Yang dipakai</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.pub}</td><td>${s.org}</td><td>${s.what}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="card">
    <h3>Catatan</h3>
    <ul class="notes">
      <li>Angka dibulatkan ke satu atau dua desimal untuk keterbacaan; nilai aslinya ada di publikasi sumber.</li>
      <li>Tahun pada setiap grafik adalah tahun referensi data, bukan tahun publikasi.</li>
      <li>Kepadatan penduduk dihitung dari jumlah penduduk dibagi luas wilayah menurut BPS.</li>
      <li>Situs ini statis dan berjalan tanpa internet: tidak ada data yang dikirim ke mana pun.</li>
    </ul>
  </section>
  <section class="card">
    <h3>Tentang StatNusa</h3>
    <p>StatNusa adalah portal statistik nasional yang dibuat untuk lomba make.fun “Make the best national statistics site”.
    Desain, teks, dan grafiknya asli. Data: ${META.sourceName}. Terakhir diperbarui ${META.updated}.</p>
  </section>`;
}

export const ROUTES = {
  '/': { title: 'Beranda', render: viewHome },
  '/penduduk': { title: 'Penduduk', render: viewPopulation },
  '/ekonomi': { title: 'Ekonomi', render: viewEconomy },
  '/harga': { title: 'Harga', render: viewPrices },
  '/tenaga-kerja': { title: 'Tenaga Kerja', render: viewLabour },
  '/kesejahteraan': { title: 'Kesejahteraan', render: viewWelfare },
  '/daerah': { title: 'Daerah', render: viewRegions },
  '/metodologi': { title: 'Metodologi', render: viewMethods },
};
