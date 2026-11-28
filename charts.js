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

// The cover's archipelago: a field of dots in the rough shape of the great
// islands — an original abstract drawing, not a traced map. Coordinates are
// [x, y] on a 100 x 34 grid, west to east: Sumatra runs down the left,
// Java along the bottom, Kalimantan above Java's east, Sulawesi's K in the
// middle-east, then Maluku specks and the long body of Papua.
export function dotMap() {
  const dots = [];
  const blob = (cx, cy, rx, ry, n, seed) => {
    let s = seed;
    const rnd = () => {
      s = (s * 1103515245 + 12345) % 2147483648;
      return s / 2147483648;
    };
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd());
      dots.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d]);
    }
  };
  // Sumatra: a diagonal chain of small blobs, NW to SE.
  blob(6.5, 5.5, 2.0, 1.3, 17, 11);
  blob(9.5, 8.8, 2.0, 1.3, 17, 23);
  blob(12.5, 12.1, 2.0, 1.3, 17, 37);
  blob(15.5, 15.4, 2.0, 1.3, 16, 41);
  blob(18.5, 18.7, 1.9, 1.2, 14, 53);
  // Java: a long low band of three dense blobs.
  blob(25.5, 24.3, 3.9, 0.9, 28, 67);
  blob(33, 24.6, 3.7, 0.9, 27, 71);
  blob(40, 24.9, 2.6, 0.85, 17, 73);
  // Kalimantan: the big island above Java's eastern half.
  blob(37.5, 11.5, 5.0, 4.3, 92, 83);
  // Sulawesi: a K — centre blob with four arms.
  blob(51.5, 13.5, 1.9, 1.7, 22, 97);
  blob(55, 9.3, 2.2, 0.85, 13, 103);
  blob(55.5, 17.8, 2.0, 0.85, 13, 109);
  blob(48.8, 18.8, 1.6, 1.1, 10, 113);
  // Bali & the Lesser Sundas: a dotted chain east of Java.
  blob(44.5, 26.3, 1.0, 0.55, 7, 127);
  blob(48, 26.8, 1.4, 0.55, 9, 131);
  blob(52.5, 27.2, 1.6, 0.55, 10, 137);
  // Maluku specks.
  blob(62.5, 11.5, 1.2, 2.0, 13, 139);
  blob(65.5, 15.5, 0.9, 1.2, 7, 149);
  // Papua: the long eastern body with its bird's-head west end.
  blob(70.5, 9.5, 2.1, 1.6, 17, 151);
  blob(77.5, 12.5, 4.2, 2.2, 36, 157);
  blob(82.5, 14.2, 3.4, 1.9, 26, 167);
  blob(88.5, 16.2, 3.0, 1.6, 20, 173);
  const circles = dots
    .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="0.45"/>`)
    .join('');
  return `<svg viewBox="0 0 100 34" class="dotmap" role="img" aria-label="A dotted outline of the Indonesian archipelago">${circles}</svg>`;
}
