// The Ancient Loans Database: the script of every page. <body data-page> says which page it is:
// overview (index.html: filters, map, timeline, table), ledger (ledger.html: table and the selected loan),
// coverage (coverage.html: the texts read) and loan (loan.html: one loan). Looks: style.css.
// Reads ald.csv and coverage_log.md from the repository (config.js).

const { CSV_URL, COVERAGE_URL } = window.ALD_CONFIG;
const PAGE = document.body.dataset.page;

const $ = (id) => document.getElementById(id);
const state = { all: [], picked: {}, keywords: new Set(), sortKey: 'id', sortDir: 1, shown: [], sel: null, open: {} };

// CSV columns (in order) and the columns shown in the table.
const COLS = ['id', 'place', 'date', 'duration (years)', 'borrower', 'lender', 'volume', 'currency', 'interest (%)', 'notes'];  // order set by Hansen (Nov 2026)
const LIST_COLS = COLS.slice(0, -1);

// ---------- data ----------

// CSV text → array of rows (arrays of strings); handles quoted fields, "" escapes, CRLF.
function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v !== ''));
}

// Date field → first and last year it may fall in (BC negative); null if blank.
// 'AD 57' → 57, 57; '100 BC' → -100, -100; 'AD 101-200' → 101, 200; '24-23 BC' → -24, -23; '30 BC-AD 14' → -30, 14.
function yearRange(y) {
  let m = y.match(/^AD (\d+)(?:-(\d+))?$/);
  if (m) return [Number(m[1]), Number(m[2] || m[1])];
  m = y.match(/^(\d+)(?:-(\d+))? BC$/);
  if (m) return [-Number(m[1]), -Number(m[2] || m[1])];
  m = y.match(/^(\d+) BC-AD (\d+)$/);
  if (m) return [-Number(m[1]), Number(m[2])];
  return [null, null];
}

async function fetchLoans() {
  const res = await fetch(CSV_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const [head, ...body] = parseCsv(await res.text());
  return body.map((r) => {
    const l = Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']));
    [l.yearStart, l.yearEnd] = yearRange(l.date);
    return l;
  });
}

// ---------- years ----------

// Year filter input → sortable number: '100 BC' → -100, 'AD 57' / '57 AD' / '57' → 57.
// Returns null for empty input, NaN for input that is not a year.
function parseYear(s) {
  s = s.trim().toUpperCase();
  if (!s) return null;
  const m = s.match(/^(?:(\d+)\s*(BC|AD)?|(AD|BC)\s*(\d+))$/);
  if (!m) return NaN;
  const n = Number(m[1] ?? m[4]), era = m[2] ?? m[3];
  if (n === 0) return NaN;
  return era === 'BC' ? -n : n;
}

const fmtYear = (n) => (n < 0 ? `${-n} BC` : `AD ${n}`);

// ---------- multi-select filters (type to search, pick several) ----------

// Columns with a multi-select filter. A blank value is offered as BLANK[col].
// Overview: Location and Currency, as checklists. Ledger: Location, typed.
const MULTI = PAGE === 'overview' ? ['place', 'currency'] : ['place'];
const BLANK = { place: '(location unknown)', currency: '(currency unknown)' };
const FACET_TOP = 6;   // a checklist shows its 6 largest values, then the unknown one; a link opens the rest
const shownValue = (col, v) => (v === '' ? BLANK[col] : v);

// Fill each filter's suggestion list with the values not yet picked, with their number of loans.
function fillOptions() {
  MULTI.forEach((col) => {
    if (!$(`dl-${col}`)) return drawFacet(col);
    const counts = new Map();
    state.all.forEach((l) => counts.set(l[col], (counts.get(l[col]) || 0) + 1));
    $(`dl-${col}`).innerHTML = [...counts].filter(([v]) => !state.picked[col].has(v))
      .sort((a, b) => shownValue(col, a[0]).localeCompare(shownValue(col, b[0])))
      .map(([v, n]) => `<option value="${esc(shownValue(col, v))}">${n.toLocaleString()} loans</option>`).join('');
  });
}

// A checklist of a column's values (Hansen, Dec 2026): sorted by number of loans, the unknown one last.
function drawFacet(col) {
  const box = $(`facet-${col}`);
  const counts = new Map();
  state.all.forEach((l) => counts.set(l[col], (counts.get(l[col]) || 0) + 1));
  const vals = [...counts].sort((a, b) => (a[0] === '') - (b[0] === '') || b[1] - a[1] || a[0].localeCompare(b[0]));
  const named = vals.filter(([v]) => v !== '');
  const top = new Set(named.slice(0, FACET_TOP).map(([v]) => v));
  const shown = state.open[col] ? vals : vals.filter(([v]) => v === '' || top.has(v) || state.picked[col].has(v));
  box.querySelector('.list').innerHTML = shown.map(([v, n]) =>
    `<label><input type="checkbox" value="${esc(v)}"${state.picked[col].has(v) ? ' checked' : ''}><span>${esc(shownValue(col, v))}</span><span class="n">${n.toLocaleString()}</span></label>`).join('');
  const more = box.querySelector('button');
  more.hidden = named.length <= FACET_TOP;
  more.textContent = state.open[col] ? 'Show fewer' : `All ${named.length.toLocaleString()} ${col === 'place' ? 'locations' : 'currencies'}`;
}

// Picked values, shown as buttons; clicking one removes it.
function showPicked() {
  MULTI.forEach((col) => {
    if ($(`picked-${col}`)) $(`picked-${col}`).innerHTML = [...state.picked[col]].map((v) =>
      `<button type="button" data-col="${col}" data-value="${esc(v)}" title="Remove">${esc(shownValue(col, v))} ×</button>`).join(' ');
  });
  $('picked-q').innerHTML = [...state.keywords].map((k) =>
    `<button type="button" data-value="${esc(k)}" title="Remove">${esc(k)} ×</button>`).join(' ');
}

// Typed text → the value it names (exact, else the only or first value containing it); null if none.
function matchValue(col, text) {
  const t = text.trim().toLowerCase();
  if (!t) return null;
  const vals = [...new Set(state.all.map((l) => l[col]))].filter((v) => !state.picked[col].has(v));
  return vals.find((v) => shownValue(col, v).toLowerCase() === t)
    ?? vals.filter((v) => shownValue(col, v).toLowerCase().includes(t)).sort()[0] ?? null;
}

function pick(col, v) {
  state.picked[col].add(v);
  if ($(`f-${col}`)) $(`f-${col}`).value = '';
  update();
}

// ---------- filters in the URL (shareable links) ----------
// #from=100 BC&to=AD 100&place=Oxyrhynchus|Tebtunis&currency=drachma|talent&q=Sarapion|talent

function writeHash() {
  const prm = new URLSearchParams();
  if ($('f-from').value.trim()) prm.set('from', $('f-from').value.trim());
  if ($('f-to').value.trim()) prm.set('to', $('f-to').value.trim());
  MULTI.forEach((col) => { if (state.picked[col].size) prm.set(col, [...state.picked[col]].join('|')); });
  if (state.keywords.size) prm.set('q', [...state.keywords].join('|'));
  const h = prm.toString();
  history.replaceState(null, '', h ? `#${h}` : location.pathname + location.search);
}

function readHash() {
  const prm = new URLSearchParams(location.hash.slice(1));
  $('f-from').value = prm.get('from') || '';
  $('f-to').value = prm.get('to') || '';
  $('f-search').value = '';
  state.keywords = new Set(prm.has('q') ? prm.get('q').split('|').map((k) => k.trim().toLowerCase()).filter(Boolean) : []);
  MULTI.forEach((col) => { state.picked[col] = new Set(prm.has(col) ? prm.get(col).split('|') : []); });
}

// ---------- formatting ----------

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Volumes are numbers, e.g. '100', '12 1/6', '2/3', or one number per unit '2; 4800' (units in currency).
// Sorts by the leading number; a sum starting with a lost part sorts last.
function volumeValue(s) {
  const m = String(s).match(/^(?:(\d+)(?: (\d+)\/(\d+))?|(\d+)\/(\d+))(?=[ ;]|$)/);
  if (!m) return NaN;
  return m[4] ? m[4] / m[5] : Number(m[1]) + (m[2] ? m[2] / m[3] : 0);
}
// Notes: line breaks kept; the first line 'Source: <citation> (<link>)' shows the citation as a link.
function fmtNotes(s) {
  return esc(s).replace(/^Source: (.+?) \((https?:\/\/[^\s)]+)\)$/m,
    (m, cite, url) => `Source: <a href="${url}" target="_blank" rel="noopener">${cite}</a>`).replace(/\n/g, '<br>');
}
const fmtVolume = (s) => String(s).replace(/(^| )(\d+)(?=$| [^\d])/g, (m, sp, w) => sp + Number(w).toLocaleString());

// One field of a loan as HTML.
function cellHtml(l, c) {
  if (c === 'volume') return fmtVolume(l.volume);
  if (c === 'notes') return fmtNotes(l.notes);
  return esc(l[c]);
}

// Column name as shown on the site: 'interest (%)' -> 'Interest (%)'; the place column is shown as 'Location'.
const colLabel = (c) => (c === 'place' ? 'Location' : c[0].toUpperCase() + c.slice(1));

function setStatus(msg) {
  $('status').textContent = msg;
  $('status').hidden = !msg;
}
// 'n of N loans': how many loans a visual or table shows (Hansen, Dec 2026: "we should always indicate how many loans are in each visual").
const ofTotal = (n) => `${n.toLocaleString()} of ${state.all.length.toLocaleString()} loans`;
const nLoans = (n) => `${n.toLocaleString()} loan${n === 1 ? '' : 's'}`;
// Top bar: the number of loans in the database (does not follow the filters).
const showTotal = (n) => { $('db-count').textContent = nLoans(n); };
const DOT = '#a3271f', INK = '#111';

// ---------- map and chart (index page) ----------

// Place -> [latitude, longitude, Pleiades ID]. A new place in ald.csv needs a line here (coordinates from
// its Pleiades record, reprPoint, which is [longitude, latitude]).
const PLACES = {
  'Piraeus': [37.937222, 23.644609, 580062],
  'Pella': [40.75, 22.75, 491688],
  'Syracuse': [37.070079, 15.283336, 462503],
  'Corinth': [37.905642, 22.878614, 570182],
  'Sestos': [40.213397, 26.389269, 501609],
  'Tenedos': [39.820585, 26.035321, 550912],
  'Calauria': [37.526899, 23.476275, 570325],
  'Pharsalus': [39.288497, 22.387853, 541042],
  'Samaria': [32.276445, 35.190081, 678370],
  'Ptolemais': [32.921287, 35.079835, 678010],
  'Thebes': [38.319949, 23.317653, 541138],
  'Sparta': [37.081782, 22.424672, 570685],
  'Lampsacus': [40.346685, 26.699162, 501570],
  'Clazomenae': [38.373048, 26.786620, 550651],
  'Rhegium': [38.109279, 15.643930, 452416],
  'Smyrna': [38.417196, 27.141387, 550893],
  'Europos': [34.459007, 43.795251, 893989],
  'Phebichis': [28.819983, 30.889994, 737005],
  'Oxyrhynchus': [28.542574, 30.65172, 736983],
  'Palosis': [28.675965, 30.798219, 736988],
  'Senokomis': [28.549991, 30.709449, 737043],
  'Bacchias': [29.536946, 31.0041595, 736896],
  'Sinary': [28.77959, 30.771891, 737047],
  'Alexandria': [31.201435, 29.909773, 727070],
  'Constantinople': [41.006593, 28.965635, 520998],
  'Memphis': [29.849491, 31.255061, 736963],
  'Crocodilopolis': [29.314964, 30.839957, 736948],
  'Philadelphia': [29.453786, 31.08033, 737008],
  'Tebtunis': [29.107137, 30.762032, 737072],
  'Karanis': [29.518241, 30.903426, 736932],
  'Theadelphia': [29.348065, 30.49696, 737081],
  'Antinoopolis': [27.810563, 30.881003, 756518],
  'Athens': [37.97164747289856, 23.723954796773654, 579885],
  'Pompeii': [40.74941, 14.485429, 433032],
  'Puteoli': [40.825838, 14.1217415, 432815],
  'Rome': [41.8899769864849, 12.491258174554883, 423025],
  'Acoris': [28.189047, 30.771322, 737077],
  'Alabastrine (Hermopolite nome)': [28.040578, 30.844594, 736885],
  'Ancyron (Heracleopolite nome)': [28.766518, 30.916624, 736888],
  'Aphroditopolis': [25.369659, 32.473946, 786084],
  'Apollonopolis Heptakomias': [26.937588, 31.326702, 756534],
  'Arsinoe': [29.314964, 30.839956, 736948],
  'Aueris (Arsinoite nome)': [29.253514, 30.895832, 736918],
  'Berenicis Aegialu': [29.27611, 30.730635, 741442],
  'Dionysias': [29.40642, 30.417435, 736904],
  'Diospolis Magna': [25.664781, 32.631884, 786017],
  'Diospolis Parva': [26.016881, 32.312497, 756566],
  'Eleutheropolis': [31.614254, 34.891048, 687854],
  'Euhemeria': [29.383296, 30.533289, 736909],
  'Gaza': [31.520209, 34.451719, 687902],
  'Heracleopolis': [29.085505, 30.934575, 736920],
  'Hermonthis': [25.61988, 32.54305, 786036],
  'Hermopolis': [27.781357, 30.803758, 756574],
  'Hibis': [25.4764, 30.5552, 776181],
  'Kellis': [25.516235, 29.095387, 776189],
  'Kerkeosiris': [29.135768, 30.693039, 736936],
  'Mons Claudianus': [26.809167, 33.486944, 766348],
  'Myos Hormos': [26.156611, 34.24401, 786069],
  'Narmuthis': [29.192272, 30.641892, 736972],
  'Nessana': [30.874832, 34.431729, 687988],
  'Panopolis': [26.564888, 31.745176, 756613],
  'Pathyris': [25.369659, 32.473946, 786084],
  'Petne (Oxyrhynchite nome)': [28.661106, 30.816665, 737002],
  'Ptolemais Euergetis': [29.314964, 30.839956, 736948],
  'Soknopaiou Nesos': [29.533475, 30.668916, 737053],
  'Syene': [24.088575, 32.901491, 786123],
  'Tacona (Oxyrhynchite nome)': [28.033111, 30.833315, 737062],
  'Talao': [28.86996, 30.850006, 737064],
  'Tholthis (Oxyrhynchite nome)': [28.850057, 30.827262, 737087],
  'Titkois (Hermopolite nome)': [27.532343, 30.72925, 756663],
  'Trikomia': [29.27611, 30.730635, 741644],
};

const viz = { map: null, layer: null, chart: null, rows: [] };

// Short description of one loan for tooltips.
const loanTip = (l) => [l.id, l.date, [fmtVolume(l.volume), l.currency].filter(Boolean).join(' '),
  [l.borrower && `borrower: ${l.borrower}`, l.lender && `lender: ${l.lender}`].filter(Boolean).join('; ')].filter(Boolean);
const openLoan = (l) => { location.href = `loan.html?id=${encodeURIComponent(l.id)}`; };

// Map: one dot per loan. Loans at the same place are laid out around it in a sunflower pattern (fixed spacing
// in screen pixels, redone on zoom), so every loan stays visible. Zoomed out, when the dots of a place would
// spread more than SPREAD_KM from it, they merge into one blob sized by the number of loans (relative to the largest place, capped at BLOB_MAX); clicking the blob
// zooms in until its loans show as dots. Click a dot = open the loan.
const SPREAD_KM = 2;
const DOT_GAP = 7, DOT_R = 3.5;                         // pixels
const BLOB_MIN = 5, BLOB_MAX = 10;                      // blob radius in pixels: the largest place gets BLOB_MAX, the rest scale by area
const spreadPx = (n) => DOT_GAP * Math.sqrt(Math.max(n - 1, 0)) + DOT_R;
const kmPerPx = (lat, z) => (40075.016686 * Math.cos(lat * Math.PI / 180)) / (256 * 2 ** z);
// A Leaflet map in el on the Digital Atlas of the Roman Empire (ancient place names).
function baseMap(el) {
  const m = L.map(el, { zoomSnap: 0.25, fadeAnimation: false });
  L.tileLayer('https://dh.gu.se/tiles/imperium/{z}/{x}/{y}.png', {
    maxNativeZoom: 11, maxZoom: 15, attribution: '<a href="https://imperium.ahlfeldt.se/">Digital Atlas of the Roman Empire</a> (CC BY 4.0)',
  }).addTo(m);
  return m;
}
function drawMap(rows) {
  if (!window.L) return;
  if (!viz.map) {
    viz.map = baseMap($('map')).fitBounds([[27.3, -3.5], [47, 38.3]]);   // opening view (Hansen, Nov 2026), scaled to any screen width
    viz.layer = L.layerGroup().addTo(viz.map);
    viz.map.on('zoomend', () => drawMap(viz.rows));
  }
  viz.rows = rows;
  viz.layer.clearLayers();
  const byPlace = new Map();
  rows.forEach((l) => { if (!byPlace.has(l.place)) byPlace.set(l.place, []); byPlace.get(l.place).push(l); });
  const nMax = Math.max(1, ...[...byPlace.values()].map((v) => v.length));
  let off = 0;
  byPlace.forEach((loans, place) => {
    const p = PLACES[place];
    if (!p) { off += loans.length; return; }
    const z = viz.map.getZoom();
    if (spreadPx(loans.length) * kmPerPx(p[0], z) > SPREAD_KM) {
      const n = loans.length;
      L.circleMarker([p[0], p[1]], { radius: BLOB_MIN + (BLOB_MAX - BLOB_MIN) * Math.sqrt(n / nMax), weight: 1, color: INK, fillColor: DOT, fillOpacity: 0.75 })
        .bindTooltip(`${esc(place)}: ${n.toLocaleString()} loan${n === 1 ? '' : 's'} (click to zoom in)`)
        .on('click', () => {
          let zz = z;
          while (zz < viz.map.getMaxZoom() && spreadPx(n) * kmPerPx(p[0], zz) > SPREAD_KM) zz++;
          viz.map.setView([p[0], p[1]], zz);
        })
        .addTo(viz.layer);
      return;
    }
    const c = viz.map.latLngToLayerPoint([p[0], p[1]]);
    loans.forEach((l, i) => {
      const r = DOT_GAP * Math.sqrt(i), a = i * 2.39996;   // golden angle
      const pos = viz.map.layerPointToLatLng(L.point(c.x + r * Math.cos(a), c.y + r * Math.sin(a)));
      L.circleMarker(pos, { radius: DOT_R, weight: 1, color: INK, fillColor: DOT, fillOpacity: 0.9 })
        .bindTooltip([esc(place), ...loanTip(l).map(esc)].join('<br>'))
        .on('click', () => openLoan(l))
        .addTo(viz.layer);
    });
  });
  $('map-count').textContent = ofTotal(rows.length - off);
  $('map-note').textContent = off ? `${nLoans(off)} missing location.` : '';
}

// Chart: a timeline with one dot per loan at its exact date (a date range at its middle). Only loans with the
// same date (same year or same range) are stacked, so none hide each other. Click a dot = open the loan.
const BIN = 25;   // the full timeline starts and ends on a multiple of 25 years
function drawChart(rows) {
  if (!window.Chart) return;
  const dated = rows.filter((l) => l.yearStart != null)
    .map((l) => ({ l, mid: (l.yearStart + l.yearEnd) / 2 })).sort((a, b) => a.mid - b.mid);
  const undated = rows.length - dated.length;
  const stack = new Map();
  const points = dated.map(({ l, mid }) => {
    stack.set(l.date, (stack.get(l.date) || 0) + 1);
    return { x: mid, y: stack.get(l.date), loan: l };
  });
  // Axis in years, BC negative; ticks every 25 years (0 marks the turn from BC to AD).
  const yearLabel = (y) => (y < 0 ? `${-y} BC` : y === 0 ? 'BC | AD' : `AD ${y}`);
  const xs = points.map((p) => p.x);
  const ymax = Math.max(3, ...points.map((p) => p.y)) + 1;
  const xmin = xs.length ? Math.floor(Math.min(...xs) / BIN) * BIN : 0, xmax = xs.length ? Math.ceil(Math.max(...xs) / BIN) * BIN : BIN;
  if (!viz.chart) {
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    Chart.defaults.font.size = 13;
    Chart.defaults.color = '#555';
    viz.chart = new Chart($('chart-time'), {
      type: 'scatter',
      data: { datasets: [{ data: points, pointRadius: 4, pointHoverRadius: 6, backgroundColor: DOT }] },
      options: {
        maintainAspectRatio: false, animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx) => loanTip(ctx.raw.loan) } },
          // Zoom along the timeline: mouse wheel or pinch; drag to pan; not beyond the full range of the data.
          zoom: {
            zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: 'x' },
            pan: { enabled: true, mode: 'x' },
            limits: { x: { min: 'original', max: 'original', minRange: 2 } },
          },
        },
        onClick: (e, els) => { if (els.length) openLoan(els[0].element.$context.raw.loan); },
        scales: {
          x: { min: xmin, max: xmax, ticks: { maxTicksLimit: 25, callback: (v) => (Number.isInteger(v) ? yearLabel(v) : '') },
               title: { display: true, text: 'Timeline' } },
          y: { min: 0, max: ymax, ticks: { stepSize: 1, precision: 0 }, title: { display: true, text: '# of loans' } },
        },
      },
    });
  } else {
    viz.chart.data.datasets[0].data = points;
    Object.assign(viz.chart.options.scales.x, { min: xmin, max: xmax });
    viz.chart.options.scales.y.max = ymax;
    viz.chart.update();
    if (viz.chart.resetZoom) viz.chart.resetZoom('none');
  }
  $('chart-count').textContent = ofTotal(dated.length);
  $('chart-note').textContent = undated ? `${nLoans(undated)} missing date.` : '';
}

// ---------- filtering & table ----------

// A loan matches when it is in any picked value of each multi-select filter, its year range
// overlaps the year filter, and it contains every keyword (keywords narrow: each one added must appear).
function filtered() {
  const kws = [...state.keywords];
  const from = parseYear($('f-from').value), to = parseYear($('f-to').value);
  return state.all.filter((l) => {
    if (MULTI.some((col) => state.picked[col].size && !state.picked[col].has(l[col]))) return false;
    if (from != null && (l.yearEnd == null || l.yearEnd < from)) return false;
    if (to != null && (l.yearStart == null || l.yearStart > to)) return false;
    if (kws.length) {
      const text = LIST_COLS.map((c) => l[c]).join(' ').toLowerCase();
      if (!kws.every((k) => text.includes(k))) return false;
    }
    return true;
  });
}

function sortRows(rows) {
  const { sortKey: k, sortDir: d } = state;
  const numeric = k === 'date' || k === 'volume';
  const num = (l) => (k === 'date' ? (l.yearStart ?? NaN) : volumeValue(l.volume));
  return rows.sort((a, b) => {
    const x = numeric ? num(a) : a[k], y = numeric ? num(b) : b[k];
    const blank = (v) => v === '' || Number.isNaN(v);
    if (blank(x)) return blank(y) ? 0 : 1;
    if (blank(y)) return -1;
    return (numeric ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * d;
  });
}

const numCol = (c) => c === 'duration (years)' || c === 'volume' || c === 'interest (%)';
function render() {
  state.shown = sortRows(filtered());
  if (PAGE === 'ledger' && !state.shown.some((l) => l.id === state.sel)) state.sel = state.shown[0]?.id ?? null;
  $('loans').querySelector('tbody').innerHTML = state.shown.map((l) => `
    <tr data-id="${esc(l.id)}"${l.id === state.sel ? ' class="sel"' : ''}><td><a href="loan.html?id=${encodeURIComponent(l.id)}">${esc(l.id)}</a></td>${
      LIST_COLS.slice(1).map((c) => `<td${numCol(c) ? ' class="num"' : c === 'date' ? ' class="nw"' : ''}>${cellHtml(l, c)}</td>`).join('')}</tr>`).join('');

  document.querySelectorAll('th[data-sort]').forEach((th) => {
    th.dataset.label ||= th.textContent;
    th.textContent = th.dataset.label + (th.dataset.sort === state.sortKey ? (state.sortDir === 1 ? ' ▲' : ' ▼') : '');
  });
  const bad = ['f-from', 'f-to'].filter((id) => Number.isNaN(parseYear($(id).value)));
  if (PAGE === 'overview') {
    drawMap(state.shown);
    drawChart(state.shown);
    $('table-count').textContent = ofTotal(state.shown.length);
    setStatus(bad.length ? 'Year not understood: enter a year like 100 BC or AD 57.' : '');
  } else {
    drawPanel();
    setStatus(bad.length ? 'Year not understood: enter a year like 100 BC or AD 57.' : ofTotal(state.shown.length));
  }
}

// ---------- notes ----------

// A loan's notes, taken apart: source citation and link, original text, translation, the note lines and the credit line.
function parseNotes(notes) {
  const n = { cite: '', url: '', orig: [], trans: [], lines: [], credit: '' };
  const m = notes.match(/^Source: (.+?) \((https?:\/\/[^\s)]+)\)$/m);
  if (m) [, n.cite, n.url] = m;
  const o = notes.indexOf('Original Text:\n'), t = notes.indexOf('\nEnglish translation:\n');
  if (o < 0 || t < o) return n;
  n.orig = notes.slice(o + 15, t).trim().split('\n');
  const rest = notes.slice(t + 22).split('\n\n');
  n.trans = rest[0].trim().split('\n');
  const tail = rest.slice(1);
  if (tail.length && tail[tail.length - 1].startsWith('Original text:')) n.credit = tail.pop();
  n.lines = tail.join('\n').split('\n').filter(Boolean);
  return n;
}
// The note line 'Loan in ll. 3-12; ...' (the lines of the loan within the text), if any.
const loanLines = (n) => n.lines.find((s) => /^Loan in ll?\. ?\d/.test(s)) || '';

// ---------- selected loan (ledger page) ----------

function drawPanel() {
  const l = state.shown.find((r) => r.id === state.sel);
  if (!l) { $('panel').innerHTML = ''; return; }
  const n = parseNotes(l.notes);
  const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '');
  $('panel').innerHTML = `
    <div><span class="sc">Selected loan</span><h2>${esc(l.id)}</h2></div>
    <dl class="facts">${[
      row('Location', esc(l.place)), row('Date', esc(l.date)), row('Duration', l['duration (years)'] && `${esc(l['duration (years)'])} years`),
      row('Borrower', esc(l.borrower)), row('Lender', esc(l.lender)),
      row('Volume', esc([fmtVolume(l.volume), l.currency].filter(Boolean).join(' '))),
      row('Interest', l['interest (%)'] && `${esc(l['interest (%)'])}% a year`),
      row('Source', n.url && `<a href="${n.url}" target="_blank" rel="noopener">${esc(n.cite)}</a>`),
    ].join('')}</dl>
    ${loanLines(n) ? `<p class="small">${esc(loanLines(n))}</p>` : ''}
    <a class="btn dark" href="loan.html?id=${encodeURIComponent(l.id)}">See details</a>`;
}

// Filters changed: refresh picked values, suggestions, table and URL.
function update() {
  showPicked();
  fillOptions();
  render();
  writeHash();
}

async function load() {
  try {
    state.all = await fetchLoans();
  } catch (err) {
    return setStatus(`Could not load data. ${err.message}`);
  }
  const ys = state.all.map((l) => l.yearStart).filter((y) => y != null);
  const ye = state.all.map((l) => l.yearEnd).filter((y) => y != null);
  if (ys.length) $('f-from').placeholder = fmtYear(Math.min(...ys));
  if (ye.length) $('f-to').placeholder = fmtYear(Math.max(...ye));
  showTotal(state.all.length);
  readHash();
  update();
}

// ---------- CSV export ----------

function downloadCsv() {
  const cell = (v) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const csv = [COLS.join(','), ...state.shown.map((l) => COLS.map((c) => cell(l[c])).join(','))].join('\n') + '\n';
  const a = Object.assign(document.createElement('a'), {
    href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })),
    download: 'ald.csv',
  });
  a.click();
  URL.revokeObjectURL(a.href);
}

// ---------- loan page ----------

// '100' + 'drachma (silver)' -> '100 silver drachmas'; '23' + 'artaba (wheat)' -> '23 artabas of wheat'.
// Anything else (several units, a lost part) is shown as written.
function sumText(l) {
  if (!l.volume) return '';
  const m = l.currency.match(/^([a-z]+)(?: \(([a-z ]+)\))?$/);
  if (!m || !/^\d+( \d+\/\d+)?$|^\d+\/\d+$/.test(l.volume)) {
    const v = l.volume.split('; '), c = l.currency.split('; ');
    return v.map((x, i) => [fmtVolume(x), c[i]].filter(Boolean).join(' ')).join(' and ');
  }
  const one = l.volume === '1' || /^\d+\/\d+$/.test(l.volume);
  const unit = one ? m[1] : ({ denarius: 'denarii', sestertius: 'sestertii', solidus: 'solidi', as: 'asses', nomisma: 'nomismata' }[m[1]] || `${m[1]}s`);
  const metal = ['silver', 'gold', 'copper', 'bronze'].includes(m[2]);
  return `${fmtVolume(l.volume)} ${metal ? `${m[2]} ` : ''}${unit}${m[2] && !metal ? ` of ${m[2]}` : ''}`;
}
// One sentence from the fields; a field the source does not give is left out.
function summary(l) {
  const who = (s) => s.split('; ').join(' and ');
  const sum = sumText(l);
  let s;
  if (l.lender && l.borrower) s = sum ? `${who(l.lender)} lent ${sum} to ${who(l.borrower)}` : `${who(l.lender)} made a loan to ${who(l.borrower)}`;
  else if (l.borrower) s = `${who(l.borrower)} borrowed ${sum || 'on loan'}`;
  else if (l.lender) s = `${who(l.lender)} lent ${sum || 'on loan'}`;
  else if (sum) s = `A loan of ${sum}`;
  else return '';
  if (l.place) s += ` at ${l.place}`;
  if (l.date) s += /^(AD \d+|\d+ BC)$/.test(l.date) ? ` in ${l.date}` : `, ${l.date}`;
  const i = l['interest (%)'];
  if (i) s += i === '0' ? ', interest-free' : `, at ${i}% a year`;
  return `${s[0].toUpperCase()}${s.slice(1)}.`;
}

// Text lines '<label> <text>'; a line like '(2)' or '(verso)' marks a face, column or fragment.
const splitLine = (s) => {
  if (/^\([^)]*\)$/.test(s.trim())) return { mark: s.trim() };
  const m = s.match(/^(\S+) (.*)$/);
  return m && /\d/.test(m[1]) ? { no: m[1], text: m[2] } : { no: '', text: s };
};
// Original text beside the translation, line by line; only the lines of the loan when the notes say which they are
// (Hansen, Dec 2026: "only show the lines for the loan, and remove the rest").
function textHtml(n) {
  const head = '<div class="hd"><span></span><span class="sc">Original text</span><span class="sc">English translation</span></div>';
  if (n.orig.length !== n.trans.length) {
    return `<div class="lines">${head}<div><span></span><span class="whole">${esc(n.orig.join('\n'))}</span><span class="whole">${esc(n.trans.join('\n'))}</span></div></div>`;
  }
  let rows = n.orig.map((s, i) => ({ o: splitLine(s), t: splitLine(n.trans[i]) }));
  const m = loanLines(n).match(/^Loan in ll?\. ?(\d+)(?:-(\d+))?/);
  if (m) {
    const a = rows.findIndex((r) => r.o.no === m[1]);
    const b = a < 0 ? -1 : rows.findIndex((r, i) => i >= a && r.o.no === (m[2] || m[1]));
    if (b >= 0) rows = rows.slice(a, b + 1);
  }
  return `<div class="lines">${head}${rows.map(({ o, t }) => (o.mark
    ? `<div><span></span><span class="mark">${esc(o.mark)}</span><span class="mark">${esc(t.mark ?? t.text ?? '')}</span></div>`
    : `<div><span class="no">${esc(o.no)}</span><span>${esc(o.text)}</span><span>${esc(t.mark ?? t.text)}</span></div>`)).join('')}</div>`;
}

async function loadLoan() {
  const id = new URLSearchParams(location.search).get('id');
  if (!id) return setStatus('No loan ID given.');
  try {
    const all = await fetchLoans();
    showTotal(all.length);
    const l = all.find((r) => r.id === id);
    if (!l) return setStatus(`Loan ${id} not found.`);
    document.title = `${l.id} | Ancient Loans Database`;
    const n = parseNotes(l.notes);
    $('loan-id').textContent = l.id;
    if (n.url) $('loan-source').innerHTML = `<a class="btn" href="${n.url}" target="_blank" rel="noopener">View source: ${esc(n.cite)}</a>`;
    $('loan-summary').textContent = summary(l);

    // Facts: the columns, then the note lines 'Interest: ...', 'Term: ...', 'Date: ...', and the other loans of the same document.
    const noted = (k) => n.lines.filter((s) => s.startsWith(`${k}: `)).map((s) => esc(s.slice(k.length + 2))).join('<br>');
    const same = all.filter((r) => r.id !== l.id && n.cite && parseNotes(r.notes).cite === n.cite);
    const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '');
    const facts = [
      row('Location', esc(l.place)), row('Date', esc(l.date)), row('Duration', l['duration (years)'] && `${esc(l['duration (years)'])} years`),
      row('Borrower', esc(l.borrower)), row('Lender', esc(l.lender)),
      row('Volume', esc([fmtVolume(l.volume), l.currency].filter(Boolean).join(' '))),
      row('Interest', l['interest (%)'] && `${esc(l['interest (%)'])}% a year`),
      row('Written rate', noted('Interest')), row('Term', noted('Term')), row('Dated', noted('Date')),
      row('Same document', same.map((r) => `<a href="loan.html?id=${encodeURIComponent(r.id)}">${esc(r.id)}</a>`).join(', ')),
    ].join('');
    const other = n.lines.filter((s) => !/^(Interest|Term|Date): /.test(s));
    const p = PLACES[l.place];
    $('loan-body').innerHTML = `
      <div class="page" style="padding: 0; gap: 28px">
      <div class="loancols">
        <dl class="facts">${facts}</dl>
        ${p ? `<div class="mapbox"><div id="loan-map"></div><p class="small">${esc(l.place)}. <a href="https://pleiades.stoa.org/places/${p[2]}" target="_blank" rel="noopener">Pleiades ${p[2]}</a></p></div>` : ''}
      </div>
      ${n.orig.length ? `<section class="text"><h2>Text and translation</h2><div class="scroll">${textHtml(n)}</div></section>` : ''}
      ${other.length ? `<p class="notes">${esc(other.join('\n'))}</p>` : ''}
      ${n.credit ? `<p class="small credit">${esc(n.credit)}</p>` : ''}
      </div>`;
    // The place on the map (if its coordinates are known).
    if (p && window.L) {
      const m = baseMap($('loan-map')).setView([p[0], p[1]], 9);
      L.circleMarker([p[0], p[1]], { radius: 7, weight: 1, color: INK, fillColor: DOT, fillOpacity: 0.9 })
        .bindTooltip(esc(l.place)).addTo(m);
    }
    setStatus('');
  } catch (err) {
    setStatus(`Could not load data. ${err.message}`);
  }
}

// ---------- coverage page ----------

// coverage_log.md is one table: Text | Year | Author | Language | Location | Source Link, earliest first.
async function loadCoverage() {
  fetchLoans().then((all) => showTotal(all.length)).catch(() => {});
  let rows;
  try {
    const res = await fetch(COVERAGE_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    rows = (await res.text()).split('\n').filter((s) => s.startsWith('|')).slice(2)
      .map((s) => s.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim()));
  } catch (err) {
    return setStatus(`Could not load data. ${err.message}`);
  }
  const count = (f) => rows.filter(f).length.toLocaleString();
  const authors = [...new Set(rows.map((r) => r[2]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  $('figs').innerHTML = [
    [rows.length.toLocaleString(), 'texts read in full'], [count((r) => r[3] === 'Greek'), 'Greek'], [count((r) => r[3] === 'Latin'), 'Latin'],
    [count((r) => r[3] !== 'Greek' && r[3] !== 'Latin'), 'other or not recorded'], [authors.length.toLocaleString(), 'authors'],
  ].map(([n, k]) => `<div><b>${n}</b><span>${k}</span></div>`).join('');
  $('dl-author').innerHTML = authors.map((a) => `<option value="${esc(a)}">`).join('');
  $('c-lang').innerHTML += [...new Set(rows.map((r) => r[3]))].sort().map((v) => `<option value="${esc(v)}">${esc(v || '(not recorded)')}</option>`).join('').replace('<option value="">(', '<option value="-">(');
  const site = (u) => (/scaife\.perseus/.test(u) ? 'Scaife reader' : /papyri\.info/.test(u) ? 'papyri.info' : /edcs\./.test(u) ? 'EDCS' : new URL(u).hostname.replace(/^www\./, ''));
  const draw = () => {
    const q = $('c-search').value.trim().toLowerCase(), a = $('c-author').value.trim().toLowerCase(), lang = $('c-lang').value;
    const shown = rows.filter((r) => (!q || r[0].toLowerCase().includes(q)) && (!a || r[2].toLowerCase().includes(a))
      && (!lang || r[3] === (lang === '-' ? '' : lang)));
    $('coverage').querySelector('tbody').innerHTML = shown.map((r) => `<tr><td>${esc(r[0])}</td><td class="nw">${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${
      /^https?:/.test(r[5]) ? `<a href="${esc(r[5])}" target="_blank" rel="noopener">${site(r[5])}</a>` : esc(r[5])}</td></tr>`).join('');
    setStatus(`${shown.length.toLocaleString()} of ${rows.length.toLocaleString()} texts`);
  };
  ['c-search', 'c-author', 'c-lang'].forEach((id) => $(id).addEventListener('input', draw));
  $('c-reset').addEventListener('click', () => { ['c-search', 'c-author', 'c-lang'].forEach((id) => { $(id).value = ''; }); draw(); });
  draw();
}

// ---------- wiring ----------

if (PAGE === 'loan') {
  loadLoan();
} else if (PAGE === 'coverage') {
  loadCoverage();
} else {
  MULTI.forEach((col) => {
    const input = $(`f-${col}`);
    if (!input) {
      // Checklist: ticking a value filters by it; the link under the list shows every value.
      const box = $(`facet-${col}`);
      box.addEventListener('change', (e) => {
        state.picked[col][e.target.checked ? 'add' : 'delete'](e.target.value);
        update();
      });
      box.querySelector('button').addEventListener('click', () => { state.open[col] = !state.open[col]; drawFacet(col); });
      return;
    }
    // A value chosen from the suggestion list is picked at once; Enter picks the best match of the typed text.
    input.addEventListener('input', () => {
      const v = matchValue(col, input.value);
      if (v != null && shownValue(col, v).toLowerCase() === input.value.trim().toLowerCase()) pick(col, v);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const v = matchValue(col, input.value);
      if (v != null) pick(col, v);
    });
    $(`picked-${col}`).addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      state.picked[col].delete(b.dataset.value);
      update();
    });
  });
  ['f-from', 'f-to'].forEach((id) => $(id).addEventListener('input', () => { render(); writeHash(); }));
  // Keywords: type a word, Enter adds it; clicking a keyword removes it.
  $('f-search').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const k = $('f-search').value.trim().toLowerCase();
    if (k) state.keywords.add(k);
    $('f-search').value = '';
    update();
  });
  $('picked-q').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.keywords.delete(b.dataset.value);
    update();
  });
  $('btn-reset').addEventListener('click', () => {
    ['f-from', 'f-to', 'f-search', ...MULTI.map((c) => `f-${c}`)].forEach((id) => { if ($(id)) $(id).value = ''; });
    MULTI.forEach((col) => state.picked[col].clear());
    state.keywords.clear();
    update();
  });
  $('btn-csv').addEventListener('click', downloadCsv);
  if (PAGE === 'overview') {
    $('btn-zoom').addEventListener('click', () => { if (viz.chart && viz.chart.resetZoom) viz.chart.resetZoom(); });
    $('btn-map-zoom').addEventListener('click', () => { if (viz.map) viz.map.fitBounds([[27.3, -3.5], [47, 38.3]]); });
  } else {
    // Ledger: a click on a row selects the loan (shown beside the table); on a phone it opens the loan page.
    $('loans').querySelector('tbody').addEventListener('click', (e) => {
      const tr = e.target.closest('tr');
      if (!tr || e.target.closest('a')) return;
      if (matchMedia('(max-width: 760px)').matches) { location.href = `loan.html?id=${encodeURIComponent(tr.dataset.id)}`; return; }
      state.sel = tr.dataset.id;
      $('loans').querySelectorAll('tr.sel').forEach((r) => r.classList.remove('sel'));
      tr.classList.add('sel');
      drawPanel();
    });
  }
  document.querySelectorAll('th[data-sort]').forEach((th) => th.addEventListener('click', () => {
    state.sortDir = state.sortKey === th.dataset.sort ? -state.sortDir : 1;
    state.sortKey = th.dataset.sort;
    render();
  }));
  load();
}
