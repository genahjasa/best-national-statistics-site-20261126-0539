// StatNusa router and controls. A tiny hash router: each route is a view
// from app/views.js, rendered into #view. Controls are wired by event
// delegation on [data-action] so they survive re-renders. The theme
// toggle stores its choice in localStorage; everything else is in memory.

import { ROUTES } from './views.js';

const state = {
  homeChart: 'growth',
  homeChartType: 'line',
  popChartType: 'line',
  regionQuery: '',
  regionSort: 'pop',
  regionDir: -1,
};

const viewEl = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav a')];

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  viewEl.innerHTML = view.render(state);
  document.title = `${view.title} · StatNusa — Portal Statistik Nasional Indonesia`;
  navLinks.forEach((a) => {
    const active = a.getAttribute('href') === `#${route}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('statnusa-theme', theme);
  } catch {
    // Private mode or disabled storage: the site still works.
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀ Terang' : '☾ Gelap';
}

function initTheme() {
  let theme = 'light';
  try {
    theme = localStorage.getItem('statnusa-theme') || 'light';
  } catch {
    theme = 'light';
  }
  if (theme !== 'dark') theme = 'light';
  applyTheme(theme);
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'set-home-chart') {
    state.homeChart = target.dataset.value;
    render();
  } else if (action === 'set-home-chart-type') {
    state.homeChartType = target.dataset.value;
    render();
  } else if (action === 'set-pop-chart-type') {
    state.popChartType = target.dataset.value;
    render();
  } else if (action === 'sort-region') {
    const key = target.dataset.value;
    if (state.regionSort === key) state.regionDir *= -1;
    else {
      state.regionSort = key;
      state.regionDir = key === 'name' ? 1 : -1;
    }
    render();
  } else if (action === 'toggle-theme') {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }
});

document.addEventListener('input', (event) => {
  const target = event.target.closest('[data-action="search-region"]');
  if (!target) return;
  state.regionQuery = target.value;
  const route = currentRoute();
  viewEl.innerHTML = ROUTES[route].render(state);
  const search = document.getElementById('region-search');
  if (search) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
});

window.addEventListener('hashchange', render);

initTheme();
render();
