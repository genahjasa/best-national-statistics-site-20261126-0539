// SVG chart builders for StatNusa. Pure functions: given a series they
// return an SVG string. No library, no network, no canvas dependency.
// All charts scale to their container and carry text labels, so the
// figures stay readable when the page is viewed on a phone.

const INK = '#17322e';
const GRID = '#d9ddd2';
const TEAL = '#0e6b5c';
const AMBER = '#d98a1f';
const RED = '#b3402e';
const MUTED = '#5d6b64';

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function fmt(value, decimals = 1) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function niceMax(values) {
  const max = Math.max(...values.map((v) => Math.abs(v)));
  if (max === 0) return 1;
  const step = 10 ** Math.floor(Math.log10(max));
  return Math.ceil(max / step) * step;
}

// Line chart with a zero line when the series crosses it. Points are
// labelled with their value so the chart is readable without hovering.
export function lineChart(series, { height = 260, unit = '', decimals = 1, color = TEAL } = {}) {
  const width = 640;
  const padL = 46;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const values = series.map((p) => p.value);
  const rawMax = niceMax(values);
  const rawMin = Math.min(0, ...values);
  // When every value sits far above zero (a slowly growing series such as
  // population), a zero baseline flattens the line and parks the labels on
  // the top gridline. Then start the axis at a round floor below the
  // smallest value instead; bars keep their zero baseline elsewhere.
  let max = rawMax;
  let min = rawMin;
  const lowest = Math.min(...values);
  if (lowest > 0 && (rawMax - lowest) / rawMax < 0.2) {
    const step = 10 ** (Math.floor(Math.log10(lowest)) - 1);
    min = Math.floor(lowest / step) * step;
    if (min < 0) min = 0;
  }
  const span = max - min || 1;
  const x = (i) => padL + (i * (width - padL - padR)) / Math.max(1, series.length - 1);
  const y = (v) => padT + ((max - v) / span) * (height - padT - padB);

  let grid = '';
  const steps = 4;
  for (let s = 0; s <= steps; s++) {
    const v = min + ((max - min) * s) / steps;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, decimals)}</text>`;
  }

  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  // The area fills down to the axis base: zero when the axis starts there,
  // otherwise the bottom of the chart (a truncated axis has no zero line).
  const baseY = y(Math.max(0, min));
  const area = `${padL},${baseY} ${points} ${x(series.length - 1).toFixed(1)},${baseY}`;
  const dots = series
    .map((p, i) => {
      const neg = p.value < 0;
      const anchor = i === 0 ? 'start' : (i === series.length - 1 ? 'end' : 'middle');
      const labelX = i === 0 ? x(i) + 2 : (i === series.length - 1 ? x(i) - 2 : x(i));
      return `<circle cx="${x(i)}" cy="${y(p.value)}" r="4.5" fill="${neg ? RED : color}" stroke="#fff" stroke-width="1.5"/>` +
        `<text x="${labelX}" y="${y(p.value) - 10}" text-anchor="${anchor}" font-size="11.5" font-weight="600" fill="${INK}">${fmt(p.value, decimals)}${unit}</text>`;
    })
    .join('');
  const labels = series
    .map((p, i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="${MUTED}">${esc(p.label ?? p.year)}</text>`)
    .join('');

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik garis">${grid}` +
    `<polygon points="${area}" fill="${color}" opacity="0.08"/>` +
    `<line x1="${padL}" y1="${baseY}" x2="${width - padR}" y2="${baseY}" stroke="${INK}" stroke-width="1"/>` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${labels}</svg>`;
}

// Vertical bar chart. Bars are labelled on top; negative bars (if any)
// grow downward from the zero line.
export function barChart(series, { height = 260, unit = '', decimals = 1, color = TEAL, highlightLast = true } = {}) {
  const width = 640;
  const padL = 46;
  const padR = 16;
  const padT = 26;
  const padB = 30;
  const values = series.map((p) => p.value);
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const slot = (width - padL - padR) / series.length;
  const barW = Math.min(52, slot * 0.62);
  const x = (i) => padL + slot * i + (slot - barW) / 2;
  const y = (v) => padT + ((max - v) / span) * (height - padT - padB);
  const zeroY = y(0);

  let grid = '';
  for (let s = 0; s <= 4; s++) {
    const v = min + ((max - min) * s) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, decimals)}</text>`;
  }

  const bars = series
    .map((p, i) => {
      const neg = p.value < 0;
      const top = neg ? zeroY : y(p.value);
      const h = Math.abs(y(p.value) - zeroY);
      const fill = neg ? RED : (highlightLast && i === series.length - 1 ? AMBER : color);
      const labelY = neg ? zeroY + h + 14 : top - 7;
      return `<rect x="${x(i).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, h).toFixed(1)}" rx="3" fill="${fill}"/>` +
        `<text x="${(x(i) + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${INK}">${fmt(p.value, decimals)}${unit}</text>` +
        `<text x="${(x(i) + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="${MUTED}">${esc(p.label ?? p.year)}</text>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang">${grid}` +
    `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1"/>${bars}</svg>`;
}

// Donut chart with a legend beside it. The legend carries the numbers,
// so the chart is useful even when the slices are small.
export function donutChart(series, { size = 260, unit = '%' } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = series.reduce((sum, p) => sum + p.value, 0) || 1;
  const palette = [TEAL, AMBER, '#3d7a8c', '#7a9b6d', '#8c5a7a', '#9a8a5f'];
  let angle = -Math.PI / 2;
  let slices = '';
  series.forEach((p, i) => {
    if (!(p.value > 0)) return; // A zero slice would draw a degenerate arc.
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${palette[i % palette.length]}"/>`;
  });
  const legend = series
    .map((p, i) => `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span><span class="leg-label">${esc(p.label)}</span><strong>${fmt(p.value, 1)}${unit}</strong></li>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat">${slices}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="24" font-weight="700" fill="${INK}">${fmt(total, 1)}${unit}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">total</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

// Horizontal ranking bars, used for provinces and other comparisons.
export function rankBars(rows, { unit = '', decimals = 1 } = {}) {
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  return `<ul class="rank-bars">${rows
    .map((r) => `<li><span class="rank-name">${esc(r.label)}</span><span class="rank-track"><span class="rank-fill" style="width:${((r.value / max) * 100).toFixed(1)}%"></span></span><strong>${fmt(r.value, decimals)}${unit}</strong></li>`)
    .join('')}</ul>`;
}
