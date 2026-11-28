// views.js — one render function per view. Every figure comes from data.js
// and is printed with the source line stored beside it. The Regions and
// Economy views also export their control wiring, which main.js calls after
// the view's HTML is in the page.

import {
  META, HEADLINES, POPULATION_SERIES, POPULATION_2045, GENERATIONS, AGE_BANDS,
  PEOPLE_FACTS, URBAN_SERIES, GDP_SERIES, GDP_SECTORS, ECONOMY_FACTS,
  INFLATION_SERIES, UNEMPLOYMENT_SERIES, POVERTY_SERIES, INTERNET_SERIES,
  WELFARE_FACTS, REGIONS, PROVINCES, SOURCES,
} from './data.js';
import { lineChart, hbarChart, barChart, donutChart, dotMap } from './charts.js';

const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
const fmtInt = (n) => n.toLocaleString('en-US');

function factGrid(facts) {
  return `<div class="fact-grid">${facts
    .map((f) => `<div class="fact"><div class="fact-label">${f.label}</div><div class="fact-value">${f.value}</div><div class="fact-note">${f.note}</div></div>`)
    .join('')}</div>`;
}

function sourceLine(text) {
  return `<p class="source-line">${text}</p>`;
}

export function viewOverview() {
  const strip = HEADLINES.map(
    (h) => `<div class="headline"><div class="headline-label">${h.label}</div><div class="headline-value">${h.value}</div><div class="headline-note">${h.note}</div></div>`,
  ).join('');
  const regionRows = REGIONS.map(
    (r) => `<tr><td>${r.name}</td><td class="num">${r.population.toFixed(2)}M</td><td class="num">${((r.population / (totalPop / 1e6)) * 100).toFixed(1)}%</td></tr>`,
  ).join('');
  return `
  <section class="hero">
    <p class="kicker">A national statistics almanac</p>
    <h1>Indonesia, measured.</h1>
    <p class="lede">The world's fourth-largest population and sixteenth-largest economy, spread over
    ${fmtInt(META.islands)} islands and ${META.provinces} provinces. This almanac gathers the figures a
    visitor actually comes for — people, economy, regions and change over time — each with its source and year.</p>
    ${dotMap()}
    <p class="map-note">The archipelago drawn entirely in dots — each island formed by its own field of points: Sumatra at the left, Java along the bottom, Kalimantan above it, Sulawesi's K in the middle, the Lesser Sunda chain running east, and Papua's bird's-head body at the right. The red dot is Jakarta.</p>
  </section>
  <section class="strip" aria-label="Headline figures">${strip}</section>
  <section class="panel">
    <h2>A young country, still growing</h2>
    <p>Indonesia's population has more than tripled since 1960 and is still rising by about two million
    people a year. The line runs to the BPS projection for 2045, the centenary of independence.</p>
    ${lineChart(POPULATION_SERIES, { format: (v) => `${Math.round(v)}M`, projection: POPULATION_2045 })}
    ${sourceLine('Population in millions · World Bank / UN estimates; the ringed 2045 point is the BPS long-form projection (324.1 million).')}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Where the people are</h2>
      <table class="data-table"><thead><tr><th>Region</th><th class="num">People</th><th class="num">Share</th></tr></thead>
      <tbody>${regionRows}</tbody></table>
      ${sourceLine('BPS geographical units, mid-2025 estimates. More than half of all Indonesians live on Java, which holds under 7% of the land.')}
      <p><a class="text-link" href="#/regions">Explore all 38 provinces →</a></p>
    </section>
    <section class="panel">
      <h2>One country, two densities</h2>
      <p><strong>Jakarta</strong> packs <strong>16,155 people into each km²</strong>. <strong>South Papua</strong>,
      the largest and emptiest province, holds <strong>5 per km²</strong> — a difference of more than three
      thousand to one inside a single country.</p>
      <p>The capital is ${META.capital}. ${META.futureCapital}.</p>
      ${sourceLine('Densities from BPS province populations and land areas, mid-2025.')}
      <p><a class="text-link" href="#/people">See the people behind the figures →</a></p>
    </section>
  </div>
  <nav class="link-cards" aria-label="Sections">
    <a href="#/people"><span class="link-card-title">People &amp; Society</span><span>Generations, cities, age and how long Indonesians live.</span></a>
    <a href="#/economy"><span class="link-card-title">Economy</span><span>Output, prices, jobs and trade — with a chart you can switch.</span></a>
    <a href="#/regions"><span class="link-card-title">Regions Explorer</span><span>Search and open every one of the 38 provinces.</span></a>
    <a href="#/trends"><span class="link-card-title">Then &amp; Now</span><span>Poverty's long fall, the internet's rise, the road to 2045.</span></a>
    <a href="#/sources"><span class="link-card-title">About &amp; Sources</span><span>Where every figure on this site comes from.</span></a>
  </nav>`;
}

export function viewPeople() {
  return `
  <section class="page-head">
    <p class="kicker">People &amp; Society</p>
    <h1>Who Indonesia is</h1>
    <p class="lede">A median age of thirty, three generations sharing one labour market, and a country
    that became mostly urban within living memory.</p>
  </section>
  ${factGrid(PEOPLE_FACTS)}
  <section class="panel">
    <h2>The generations of the 2020 census</h2>
    <p>BPS counted the population by generation in the 2020 census. Generation Z and the millennials
    together are more than half the country — the workforce and the electorate at once.</p>
    ${hbarChart(GENERATIONS, { format: (v) => `${v.toFixed(2)}%` })}
    ${sourceLine('Share of the 270.2 million people counted · BPS, Census 2020.')}
  </section>
  <div class="two-col">
    <section class="panel donut-panel">
      <h2>Young, working-age, ageing slowly</h2>
      ${donutChart(AGE_BANDS)}
      <ul class="legend">
        ${AGE_BANDS.map((b) => `<li><strong>${b.name}</strong> — ${b.share.toFixed(1)}%</li>`).join('')}
      </ul>
      ${sourceLine('Shares of population · World Bank, 2024. One Indonesian in fourteen is now over 65; in 1970 it was one in twenty-eight.')}
    </section>
    <section class="panel">
      <h2>The move to the cities</h2>
      <p>In 1960 one Indonesian in seven lived in a town or city. Today it is nearly three in five,
      and the share is still climbing by about half a point a year.</p>
      ${lineChart(URBAN_SERIES, { format: (v) => `${Math.round(v)}%` })}
      ${sourceLine('Urban share of population, percent · World Bank, 1960–2024.')}
    </section>
  </div>`;
}

export function viewEconomy() {
  return `
  <section class="page-head">
    <p class="kicker">Economy</p>
    <h1>What Indonesia makes</h1>
    <p class="lede">Southeast Asia's largest economy: steady five-percent growth, inflation back near
    historic lows, and unemployment below its pre-pandemic level.</p>
  </section>
  ${factGrid(ECONOMY_FACTS)}
  <section class="panel">
    <h2>Eleven years of output</h2>
    <p>Switch the chart between the whole economy and output per person. The 2020 dip is the pandemic;
    by 2022 both lines had passed their pre-pandemic marks.</p>
    <div class="toggle" role="group" aria-label="Chart series">
      <button type="button" class="toggle-btn is-on" data-gdp-mode="gdp">Total GDP</button>
      <button type="button" class="toggle-btn" data-gdp-mode="perCapita">GDP per person</button>
    </div>
    <div id="gdp-chart">${gdpChart('gdp')}</div>
    ${sourceLine('Current US dollars · World Bank, World Development Indicators.')}
  </section>
  <section class="panel">
    <h2>Where output comes from</h2>
    ${hbarChart(GDP_SECTORS, { format: (v) => `${v.toFixed(2)}%` })}
    ${sourceLine('Share of GDP by industry · BPS, 2024. Manufacturing is the largest single industry; services together are larger still.')}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Prices, calmed</h2>
      ${lineChart(INFLATION_SERIES, { format: (v) => `${v.toFixed(1)}%` })}
      ${sourceLine('Consumer-price inflation, December year-on-year · BPS. The 2022 spike was the global fuel and food shock.')}
    </section>
    <section class="panel">
      <h2>Jobs, recovered</h2>
      ${lineChart(UNEMPLOYMENT_SERIES, { format: (v) => `${v.toFixed(1)}%` })}
      ${sourceLine('Open unemployment rate, August survey · BPS. 4.91% in 2024 is the lowest in the series shown.')}
    </section>
  </div>`;
}

function gdpChart(mode) {
  const pts = GDP_SERIES.map((d) => ({ year: d.year, value: mode === 'gdp' ? d.gdp : d.perCapita }));
  return lineChart(pts, {
    format: mode === 'gdp' ? (v) => `$${fmtInt(Math.round(v))}B` : (v) => `$${fmtInt(Math.round(v))}`,
  });
}

export function initEconomy(root) {
  const box = root.querySelector('#gdp-chart');
  root.querySelectorAll('[data-gdp-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-gdp-mode]').forEach((b) => b.classList.toggle('is-on', b === btn));
      box.innerHTML = gdpChart(btn.dataset.gdpMode);
    });
  });
}

export function viewRegions() {
  const regionBars = REGIONS.map((r) => ({ name: r.name, share: r.population }));
  return `
  <section class="page-head">
    <p class="kicker">Regions Explorer</p>
    <h1>38 provinces, one republic</h1>
    <p class="lede">Search the provinces, narrow them by island group, sort them three ways — and open
    any province to see its capital, people, land and density.</p>
  </section>
  <section class="panel">
    <h2>People by island group</h2>
    ${hbarChart(regionBars, { format: (v) => `${v.toFixed(1)}M` })}
    ${sourceLine('Population in millions · BPS geographical units, mid-2025 estimates.')}
  </section>
  <section class="panel">
    <div class="controls">
      <label class="control-grow">Search provinces
        <input id="prov-search" type="search" placeholder="Try “Papua” or “Java”…" autocomplete="off">
      </label>
      <label>Sort by
        <select id="prov-sort">
          <option value="pop">Population</option>
          <option value="area">Land area</option>
          <option value="density">Density</option>
          <option value="name">Name</option>
        </select>
      </label>
    </div>
    <div class="chips" id="prov-chips" role="group" aria-label="Island group filter"></div>
    <div id="prov-detail" aria-live="polite"></div>
    <div class="prov-grid" id="prov-grid"></div>
    <p class="source-line" id="prov-count"></p>
    ${sourceLine('Population: BPS mid-2025 estimates. Land area and density: BPS province tables. Share is of the 38 provinces’ combined population.')}
  </section>`;
}

export function initRegions(root) {
  const units = ['All', ...new Set(PROVINCES.map((p) => p.unit))];
  let unit = 'All';
  let query = '';
  let sort = 'pop';
  let selected = 'West Java';
  const chips = root.querySelector('#prov-chips');
  const grid = root.querySelector('#prov-grid');
  const detail = root.querySelector('#prov-detail');
  const count = root.querySelector('#prov-count');

  chips.innerHTML = units
    .map((u) => `<button type="button" class="chip${u === 'All' ? ' is-on' : ''}" data-unit="${u}">${u}</button>`)
    .join('');

  function renderDetail() {
    const p = PROVINCES.find((x) => x.name === selected);
    if (!p) {
      detail.innerHTML = '';
      return;
    }
    const share = ((p.pop / totalPop) * 100).toFixed(1);
    detail.innerHTML = `<div class="prov-detail">
      <div><div class="prov-detail-name">${p.name}</div><div class="prov-detail-unit">${p.unit} · capital ${p.capital}</div></div>
      <dl>
        <div><dt>Population</dt><dd>${fmtInt(p.pop)}</dd></div>
        <div><dt>Land area</dt><dd>${fmtInt(p.area)} km²</dd></div>
        <div><dt>Density</dt><dd>${fmtInt(p.density)} per km²</dd></div>
        <div><dt>Share of Indonesia</dt><dd>${share}%</dd></div>
      </dl></div>`;
  }

  function renderGrid() {
    let list = PROVINCES.filter(
      (p) => (unit === 'All' || p.unit === unit) && p.name.toLowerCase().includes(query),
    );
    list = [...list].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]));
    grid.innerHTML = list
      .map(
        (p) => `<button type="button" class="prov${p.name === selected ? ' is-on' : ''}" data-prov="${p.name}">
          <span class="prov-name">${p.name}</span>
          <span class="prov-pop">${(p.pop / 1e6).toFixed(2)}M people</span>
          <span class="prov-sub">${p.capital} · ${fmtInt(p.density)}/km²</span></button>`,
      )
      .join('');
    count.textContent = `${list.length} of ${PROVINCES.length} provinces shown.`;
    grid.querySelectorAll('[data-prov]').forEach((b) =>
      b.addEventListener('click', () => {
        selected = b.dataset.prov;
        renderDetail();
        renderGrid();
      }),
    );
  }

  chips.querySelectorAll('[data-unit]').forEach((b) =>
    b.addEventListener('click', () => {
      unit = b.dataset.unit;
      chips.querySelectorAll('[data-unit]').forEach((x) => x.classList.toggle('is-on', x === b));
      renderGrid();
    }),
  );
  root.querySelector('#prov-search').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    renderGrid();
  });
  root.querySelector('#prov-sort').addEventListener('change', (e) => {
    sort = e.target.value;
    renderGrid();
  });

  renderDetail();
  renderGrid();
}

export function viewTrends() {
  return `
  <section class="page-head">
    <p class="kicker">Then &amp; Now</p>
    <h1>How Indonesia is changing</h1>
    <p class="lede">Three long lines tell the modern story: poverty falling for a generation, a
    population still rising toward 2045, and a country that came online in a single decade.</p>
  </section>
  ${factGrid(WELFARE_FACTS)}
  <section class="panel">
    <h2>Poverty's long fall</h2>
    <p>One Indonesian in five was poor in 2000; fewer than one in eleven is today. The line rises once —
    2021, the pandemic year — then resumes its fall to the lowest rate BPS has recorded.</p>
    ${lineChart(POVERTY_SERIES, { format: (v) => `${v.toFixed(1)}%` })}
    ${sourceLine('Share of population under the national poverty line, March surveys · BPS. The line is the cost of 2,100 kcal a day plus basic non-food needs.')}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>The road to 2045</h2>
      ${lineChart(POPULATION_SERIES, { format: (v) => `${Math.round(v)}M`, projection: POPULATION_2045 })}
      ${sourceLine('Millions of people · World Bank / UN to 2024; BPS projection for 2045, the independence centenary (“Indonesia Emas 2045”).')}
    </section>
    <section class="panel">
      <h2>A country comes online</h2>
      ${barChart(INTERNET_SERIES, { format: (v) => `${v.toFixed(0)}%` })}
      ${sourceLine('People using the internet, percent of population · World Bank. Two Indonesians in three came online between 2015 and 2024.')}
    </section>
  </div>
  <section class="panel">
    <h2>The demographic window</h2>
    <p>With 68.1% of people aged 15–64 and a median age of 30.1, Indonesia is inside the window planners
    call the demographic dividend: many earners, comparatively few dependants. BPS and Bappenas expect the
    window to stay open into the 2030s — the wager behind the 2045 goal is that schools, jobs and cities
    are built fast enough to use it.</p>
    ${sourceLine('Age shares · World Bank, 2024. Median age · UN World Population Prospects, 2024.')}
  </section>`;
}

export function viewSources() {
  return `
  <section class="page-head">
    <p class="kicker">About &amp; Sources</p>
    <h1>Where the figures come from</h1>
    <p class="lede">AngkaNusa is an independent almanac, written and designed for this site. It is not
    published by BPS or any government body; it republishes their figures, with the source and year
    printed beside every number, so any figure here can be checked at its origin.</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${s.name}.</strong> ${s.detail}</li>`).join('')}
    </ul>
  </section>
  <section class="panel">
    <h2>Reading the figures</h2>
    <p><strong>Two population totals appear on this site, on purpose.</strong> The cover and People views
    use the World Bank's 2024 estimate (283.5 million), the series that is consistent across years and
    countries. The Regions view uses BPS's own mid-2025 provincial estimates, which sum to about
    284.4 million. Different vintages, both labelled where they stand.</p>
    <p><strong>GDP is in current US dollars</strong> (World Bank), so the 2015 dip in the Economy chart is
    the rupiah's exchange rate, not a shrinking economy — output per person tells the same story.</p>
    <p><strong>The poverty line is Indonesia's national line</strong>, set by BPS at the cost of a
    2,100 kcal daily food basket plus basic non-food needs; it is lower than the World Bank's
    international lines, which is why the rates differ between publishers.</p>
  </section>`;
}
