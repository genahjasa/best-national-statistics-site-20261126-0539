// Data for StatNusa: national statistics of Indonesia, compiled from
// publications of Badan Pusat Statistik (BPS). Every series carries its
// source and reference year; the Metodologi view lists the publications.
// Figures are rounded for display; see app/views.js for how they render.

export const META = {
  country: 'Indonesia',
  sourceName: 'Badan Pusat Statistik (BPS)',
  updated: 'November 2026',
  note: 'Angka diringkas dari publikasi BPS. Rincian sumber ada di halaman Metodologi.',
};

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Population, mid-year, millions (BPS, Proyeksi Penduduk 2020-2050;
// 2020 is the Population Census result).
export const POPULATION = [
  { year: 2019, value: 268.07 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.25 },
  { year: 2022, value: 275.77 },
  { year: 2023, value: 278.69 },
  { year: 2024, value: 281.6 },
];

// Real GDP growth, % year-on-year (BPS, Berita Resmi Statistik).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// GDP at current prices, Rp trillion (BPS).
export const GDP_NOMINAL = [
  { year: 2019, value: 15833 },
  { year: 2020, value: 15443 },
  { year: 2021, value: 16977 },
  { year: 2022, value: 19588 },
  { year: 2023, value: 20892 },
  { year: 2024, value: 22139 },
];

// GDP per capita, Rp million (BPS).
export const GDP_PER_CAPITA = [
  { year: 2019, value: 59.1 },
  { year: 2020, value: 56.9 },
  { year: 2021, value: 62.2 },
  { year: 2022, value: 71.0 },
  { year: 2023, value: 74.9 },
  { year: 2024, value: 78.6 },
];

// Consumer-price inflation, December year-on-year, % (BPS).
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Monthly CPI inflation, year-on-year, % (BPS, 2024).
export const INFLATION_MONTHLY_2024 = [
  { label: 'Jan', value: 2.57 },
  { label: 'Feb', value: 2.75 },
  { label: 'Mar', value: 3.05 },
  { label: 'Apr', value: 3.0 },
  { label: 'Mei', value: 2.84 },
  { label: 'Jun', value: 2.51 },
  { label: 'Jul', value: 2.13 },
  { label: 'Agu', value: 2.12 },
  { label: 'Sep', value: 1.84 },
  { label: 'Okt', value: 1.71 },
  { label: 'Nov', value: 1.55 },
  { label: 'Des', value: 1.57 },
];

// Open unemployment rate (TPT), August, % (BPS, Sakernas).
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Labour-force participation rate (TPAK), August, % (BPS, Sakernas).
export const PARTICIPATION = [
  { year: 2019, value: 68.02 },
  { year: 2020, value: 67.77 },
  { year: 2021, value: 68.76 },
  { year: 2022, value: 68.63 },
  { year: 2023, value: 69.48 },
  { year: 2024, value: 70.63 },
];

// Poverty rate, March, % of population (BPS, Susenas).
export const POVERTY = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Gini ratio, March (BPS, Susenas).
export const GINI = [
  { year: 2019, value: 0.382 },
  { year: 2020, value: 0.381 },
  { year: 2021, value: 0.384 },
  { year: 2022, value: 0.381 },
  { year: 2023, value: 0.379 },
  { year: 2024, value: 0.379 },
];

// Human Development Index (BPS).
export const HDI = [
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Exports and imports of goods, US$ billion (BPS).
export const TRADE = [
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Share of GDP by field of business, 2024, % (BPS).
export const SECTORS_2024 = [
  { label: 'Industri pengolahan', value: 18.7 },
  { label: 'Perdagangan', value: 12.9 },
  { label: 'Pertanian, kehutanan, perikanan', value: 12.4 },
  { label: 'Konstruksi', value: 10.1 },
  { label: 'Pertambangan dan penggalian', value: 9.0 },
  { label: 'Lapangan usaha lainnya', value: 36.9 },
];

// Age structure, 2024, % of population (BPS projection).
export const AGE_2024 = [
  { label: '0–14 tahun', value: 24.3 },
  { label: '15–64 tahun', value: 68.9 },
  { label: '65 tahun ke atas', value: 6.8 },
];

// Ten largest provinces by population, 2024 (BPS projection).
// Density is computed from the province area published by BPS.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, area: 37040, density: 1348 },
  { name: 'Jawa Timur', pop: 41.81, area: 48036, density: 870 },
  { name: 'Jawa Tengah', pop: 37.89, area: 34337, density: 1104 },
  { name: 'Sumatera Utara', pop: 15.59, area: 72981, density: 214 },
  { name: 'Banten', pop: 12.43, area: 9662, density: 1286 },
  { name: 'DKI Jakarta', pop: 10.56, area: 664, density: 15900 },
  { name: 'Sulawesi Selatan', pop: 9.49, area: 46717, density: 203 },
  { name: 'Lampung', pop: 9.48, area: 34624, density: 274 },
  { name: 'Sumatera Selatan', pop: 8.84, area: 91592, density: 97 },
  { name: 'Riau', pop: 6.97, area: 87024, density: 80 },
];

// Key labour numbers, August 2024 (BPS, Sakernas). The unemployment rate
// implied here (7,3 / 149,0 = 4,9%) matches the published TPT of 4,91%.
export const LABOUR_2024 = [
  { label: 'Angkatan kerja', value: '149,0 juta orang' },
  { label: 'Penduduk bekerja', value: '141,7 juta orang' },
  { label: 'Penganggur', value: '7,3 juta orang' },
  { label: 'Pengangguran muda (15–24 th)', value: '16,9%' },
  { label: 'Pekerja informal', value: '58,5% dari yang bekerja' },
];

// Latest official releases (Berita Resmi Statistik, BPS).
export const RELEASES = [
  { date: '5 Nov 2024', title: 'Tingkat Pengangguran Terbuka Agustus 2024 sebesar 4,91 persen', tag: 'Ketenagakerjaan' },
  { date: '1 Jul 2024', title: 'Persentase penduduk miskin Maret 2024 sebesar 9,03 persen', tag: 'Kemiskinan' },
  { date: '15 Mei 2024', title: 'Indeks Pembangunan Manusia 2023 mencapai 74,39', tag: 'Pembangunan manusia' },
  { date: '5 Feb 2025', title: 'Ekonomi Indonesia 2024 tumbuh 5,03 persen', tag: 'Pertumbuhan ekonomi' },
  { date: '2 Des 2024', title: 'Inflasi November 2024 sebesar 1,55 persen (y-on-y)', tag: 'Harga' },
  { date: '15 Jan 2025', title: 'Ekspor Desember 2024 mencapai US$23,46 miliar', tag: 'Perdagangan' },
];

// Headline indicators shown on the home page.
export const HEADLINES = [
  { label: 'Penduduk', en: 'Population', value: '281,6 jt', sub: 'pertengahan 2024', source: 'BPS, Proyeksi Penduduk', href: '#/penduduk' },
  { label: 'Pertumbuhan ekonomi', en: 'GDP growth', value: '5,03%', sub: 'tahun 2024 (y-on-y)', source: 'BPS, Berita Resmi Statistik', href: '#/ekonomi' },
  { label: 'Inflasi', en: 'Inflation', value: '1,57%', sub: 'Desember 2024 (y-on-y)', source: 'BPS, Berita Resmi Statistik', href: '#/harga' },
  { label: 'Pengangguran terbuka', en: 'Unemployment', value: '4,91%', sub: 'Agustus 2024', source: 'BPS, Sakernas', href: '#/tenaga-kerja' },
  { label: 'Penduduk miskin', en: 'Poverty rate', value: '9,03%', sub: 'Maret 2024', source: 'BPS, Susenas', href: '#/kesejahteraan' },
  { label: 'IPM', en: 'Human Development Index', value: '75,02', sub: 'tahun 2024', source: 'BPS', href: '#/kesejahteraan' },
];

export const SOURCES = [
  { pub: 'Statistik Indonesia 2025', org: 'BPS', what: 'Penduduk, PDB, perdagangan, dan indikator sosial utama 2019–2024.' },
  { pub: 'Berita Resmi Statistik', org: 'BPS', what: 'Rilis pertumbuhan ekonomi, inflasi, ekspor-impor, dan pengangguran.' },
  { pub: 'Proyeksi Penduduk Indonesia 2020–2050', org: 'BPS', what: 'Jumlah dan struktur umur penduduk menurut provinsi.' },
  { pub: 'Survei Angkatan Kerja Nasional (Sakernas), Agustus 2024', org: 'BPS', what: 'TPT, TPAK, dan pengangguran menurut kelompok umur.' },
  { pub: 'Survei Sosial Ekonomi Nasional (Susenas), Maret 2024', org: 'BPS', what: 'Tingkat kemiskinan dan rasio gini.' },
  { pub: 'Indeks Pembangunan Manusia 2024', org: 'BPS', what: 'IPM nasional dan komponennya.' },
];
