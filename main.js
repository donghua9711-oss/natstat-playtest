// main.js — the router. Each hash route renders one view from views.js into
// <main>, marks the matching nav link, and runs the view's control wiring
// when it has any. Unknown routes fall back to the overview.

import { viewOverview, viewPeople, viewEconomy, viewRegions, viewTrends, viewSources, initEconomy, initRegions } from './views.js';

const ROUTES = {
  '': { render: viewOverview, init: null },
  people: { render: viewPeople, init: null },
  economy: { render: viewEconomy, init: initEconomy },
  regions: { render: viewRegions, init: initRegions },
  trends: { render: viewTrends, init: null },
  sources: { render: viewSources, init: null },
};

const main = document.getElementById('view');

function route() {
  const key = location.hash.replace(/^#\/?/, '').split('/')[0];
  const entry = ROUTES[key] ?? ROUTES[''];
  main.innerHTML = entry.render();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('is-on', a.dataset.nav === (ROUTES[key] ? key : ''));
  });
  if (entry.init) entry.init(main);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
