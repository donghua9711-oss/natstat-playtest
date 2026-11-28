// charts.js — small hand-rolled SVG chart builders. Each returns an SVG
// string; views place them. No library: the whole file is the chart engine.

const INK = '#10312c';
const ACCENT = '#bc4526';
const FAINT = '#8a7f6d';
const GRID = '#e3dcc9';

function fmt(n, digits = 0) {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// A line chart over {year, value} points. `format` renders axis and label
// values. When `projection` ({year, value}) is given, a dashed segment runs
// from the last real point to it and the point is ringed, not filled.
export function lineChart(points, { width = 640, height = 260, format = (v) => fmt(v), projection = null, unit = '' } = {}) {
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const all = projection ? [...points, projection] : points;
  const xs = all.map((p) => p.year);
  const ys = all.map((p) => p.value);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  let yMin = Math.min(...ys);
  let yMax = Math.max(...ys);
  if (yMin > 0) yMin = Math.min(0, yMin - (yMax - yMin) * 0.1);
  const yPad = (yMax - yMin) * 0.12;
  yMax += yPad;
  if (yMin === 0) yMin = 0;
  const X = (yr) => padL + ((yr - xMin) / (xMax - xMin)) * (width - padL - padR);
  const Y = (v) => padT + (1 - (v - yMin) / (yMax - yMin)) * (height - padT - padB);

  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  // gridlines + y labels at min, mid, max
  for (const f of [0, 0.5, 1]) {
    const v = yMin + (yMax - yMin) * f;
    const y = Y(v);
    out += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="chart-axis">${format(v)}</text>`;
  }
  // x labels: first, middle, last
  const labelYears = [points[0].year, points[Math.floor(points.length / 2)].year, points[points.length - 1].year];
  if (projection) labelYears.push(projection.year);
  for (const yr of [...new Set(labelYears)]) {
    out += `<text x="${X(yr)}" y="${height - 8}" text-anchor="middle" class="chart-axis">${yr}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p.year).toFixed(1)},${Y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if (projection) {
    const last = points[points.length - 1];
    out += `<line x1="${X(last.year)}" y1="${Y(last.value)}" x2="${X(projection.year)}" y2="${Y(projection.value)}" stroke="${ACCENT}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    out += `<circle cx="${X(projection.year)}" cy="${Y(projection.value)}" r="4.5" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>`;
  }
  for (const p of points) {
    out += `<circle cx="${X(p.year)}" cy="${Y(p.value)}" r="3.2" fill="${INK}"/>`;
  }
  const last = points[points.length - 1];
  out += `<text x="${X(last.year) - 6}" y="${Y(last.value) - 10}" text-anchor="end" class="chart-value">${format(last.value)}${unit}</text>`;
  if (projection) {
    out += `<text x="${X(projection.year)}" y="${Y(projection.value) - 10}" text-anchor="end" class="chart-value accent">${format(projection.value)}${unit}</text>`;
  }
  out += '</svg>';
  return out;
}

// Horizontal bars for {name, share} rows, value labels at the bar ends.
export function hbarChart(rows, { width = 640, format = (v) => `${fmt(v, 2)}%`, max = null } = {}) {
  const rowH = 34;
  const labelW = 218;
  const valueW = 74;
  const height = rows.length * rowH + 8;
  const top = max ?? Math.max(...rows.map((r) => r.share)) * 1.08;
  const barW = width - labelW - valueW;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  rows.forEach((r, i) => {
    const y = i * rowH + 6;
    const w = Math.max(2, (r.share / top) * barW);
    out += `<text x="0" y="${y + 16}" class="chart-label">${r.name}</text>`;
    out += `<rect x="${labelW}" y="${y + 2}" width="${w.toFixed(1)}" height="17" fill="${i === 0 ? ACCENT : INK}"/>`;
    out += `<text x="${labelW + w + 8}" y="${y + 16}" class="chart-value-sm">${format(r.share)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Vertical bars for short series (e.g. internet adoption).
export function barChart(points, { width = 640, height = 250, format = (v) => fmt(v) } = {}) {
  const padL = 44;
  const padR = 10;
  const padT = 22;
  const padB = 28;
  const yMax = Math.max(...points.map((p) => p.value)) * 1.15;
  const slot = (width - padL - padR) / points.length;
  const bw = Math.min(74, slot * 0.58);
  const Y = (v) => padT + (1 - v / yMax) * (height - padT - padB);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  out += `<line x1="${padL}" y1="${Y(0)}" x2="${width - padR}" y2="${Y(0)}" stroke="${GRID}"/>`;
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${Y(p.value)}" width="${bw}" height="${(Y(0) - Y(p.value)).toFixed(1)}" fill="${i === points.length - 1 ? ACCENT : INK}"/>`;
    out += `<text x="${cx}" y="${Y(p.value) - 7}" text-anchor="middle" class="chart-value-sm">${format(p.value)}</text>`;
    out += `<text x="${cx}" y="${height - 8}" text-anchor="middle" class="chart-axis">${p.year}</text>`;
  });
  out += '</svg>';
  return out;
}

// A donut for three-part shares (age bands). Segments drawn as stroked arcs.
export function donutChart(parts, { size = 240 } = {}) {
  const r = size / 2 - 14;
  const c = 2 * Math.PI * r;
  const colors = [INK, ACCENT, '#d9a441'];
  let offset = 0;
  let arcs = '';
  parts.forEach((p, i) => {
    const len = (p.share / 100) * c;
    arcs += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="26" stroke-dasharray="${Math.max(0, len - 3)} ${c - len + 3}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`;
    offset += len;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" class="chart donut">${arcs}<text x="${size / 2}" y="${size / 2 - 4}" text-anchor="middle" class="donut-big">68.1%</text><text x="${size / 2}" y="${size / 2 + 18}" text-anchor="middle" class="chart-axis">are 15–64</text></svg>`;
}

// The cover's map: the archipelago drawn entirely in dots — each island's
// outline (the polygons below, in the islands' true relative positions) is
// filled with a field of points on a staggered grid, so the dots join up
// into Sumatra's diagonal, Java's long band, Kalimantan's round mass,
// Sulawesi's K, the Lesser Sunda chain, Maluku's specks and Papua's
// bird's-head body. An original drawing, not a traced map. The grid runs
// over a 120 x 36 field, west to east.
export function dotMap() {
  const islands = [
    // Sumatra
    '3.3,1.8 9.5,2.4 11.8,5.8 18.5,9.6 21.3,12.6 24,16.2 27,19 29.5,24.8 28.3,26.6 25,23 20.8,20.6 16,14.8 12,9.6 5,3.4',
    // Java
    '28.3,26.6 32,25.4 36.5,26.4 41,26.8 46.8,27.2 51.5,28.6 51,29.8 40,28.8 31.3,28.4',
    // Madura
    '45.5,25.9 51,26.1 50.6,27 45.8,26.8',
    // Kalimantan
    '38.3,13.2 39.8,9.2 47.5,5.2 55.8,4.2 59,6.4 59.8,11 57,15.6 55.8,20.2 51,19.6 42.5,18.8 40.8,18.8 39,16.2',
    // Sulawesi — the K
    '62.5,11.8 67.5,10.6 73.8,11.4 77,10 75,12.2 72,14.2 70,16.6 72.8,18.2 69.5,19.8 67.5,21.4 71.5,24.8 67.3,23.4 65.8,21.5 63.5,24.2 63,19.8 62.3,16.2 64.3,13.8',
    // Bali, Lombok, Sumbawa, Flores, Timor — the Lesser Sunda chain
    '49.8,29.2 52.3,29 52.6,29.9 50.2,30.1',
    '54.6,29.9 57.3,29.8 57.5,30.6 54.8,30.7',
    '58.6,30.1 62.8,30.3 63,31.1 58.8,31',
    '64.2,29.9 68.8,30.4 69,31.2 64.4,30.8',
    '72.5,32.6 76.5,31 82,30.6 82.4,31.8 77,33.6 73,33.8',
    // Bangka and Belitung, off Sumatra's east coast
    '30.6,16.6 32.4,17.2 31.8,18.6 30.4,18',
    '34.2,18.2 35.8,18.6 35.4,19.6 34,19.2',
    // Halmahera, Seram and Buru — Maluku
    '84.3,8.6 86.8,9.8 85.6,11.6 87.2,13.4 85.4,13 84,14.6 83.4,11',
    '86.5,18.6 92.5,18.9 92.7,19.8 86.7,19.5',
    '80.6,19.2 82.6,19.4 82.4,20.4 80.8,20.3',
    // Papua — the bird's head and the long body east
    '92.3,14 95,14.6 96.5,16 102.5,16.8 106.5,16.6 116.8,18.2 117.5,18.2 117.5,26 115,29.4 111.3,28.8 105,21.6 100,20.6 96.5,20.8 95.8,18.8 93,16.8 90.8,15.6',
  ];
  const inside = (pts, x, y) => {
    let hit = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i];
      const [xj, yj] = pts[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  };
  let seed = 20261128;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const dots = [];
  for (const poly of islands) {
    const pts = poly.split(' ').map((p) => p.split(',').map(Number));
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const step = 1.02;
    let row = 0;
    for (let gy = Math.min(...ys); gy <= Math.max(...ys); gy += step, row++) {
      for (let gx = Math.min(...xs) + (row % 2 ? step / 2 : 0); gx <= Math.max(...xs); gx += step) {
        const x = gx + (rnd() - 0.5) * 0.22;
        const y = gy + (rnd() - 0.5) * 0.22;
        if (inside(pts, x, y)) dots.push([x, y]);
      }
    }
  }
  const circles = dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="0.42"/>`).join('');
  return `<svg viewBox="0 0 120 36" class="dotmap" role="img" aria-label="The Indonesian archipelago drawn in dots">${circles}` +
    '<circle cx="24.5" cy="11.5" r="0.5"/><circle cx="26.5" cy="12.3" r="0.42"/><circle cx="9.5" cy="13.5" r="0.6"/>' +
    '<circle class="cap" cx="32" cy="25.4" r="1.0"/>' +
    '<text class="map-label" x="33.6" y="24.4">Jakarta</text>' +
    '<text class="map-label" x="4" y="31">SUMATRA</text>' +
    '<text class="map-label" x="35" y="33.4">JAVA</text>' +
    '<text class="map-label" x="43" y="3.4">KALIMANTAN</text>' +
    '<text class="map-label" x="60" y="28.6">SULAWESI</text>' +
    '<text class="map-label" x="100" y="12.4">PAPUA</text>' +
    '</svg>';
}
