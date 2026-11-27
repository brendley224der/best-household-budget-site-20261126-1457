// Hearth Ledger: hash router and control wiring. Pages are rendered from
// views.js; this file puts them on screen and makes every control work.
//
//   #/                dashboard
//   #/transactions    transactions (with ?cat= & q= filters)
//   #/budgets         budgets
//   #/goals           savings goals
//   #/bills           recurring bills
//   #/reports         reports
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES } from './data.js';
import {
  loadState, saveState, resetState, addTransaction, deleteTransaction,
  setBudget, contributeGoal, setBillPaid, monthSummary, sixMonths,
} from './store.js';
import { drawDonut, drawBars } from './charts.js';
import { dashboard, transactionsPage, budgetsPage, goalsPage, billsPage, reportsPage } from './views.js';

const app = document.getElementById('app');
const state = loadState();
let filter = { cat: '', q: '' };

function parseHash() {
  const [path, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '/', cat: params.get('cat') || '', q: params.get('q') || '' };
}

function render() {
  window.__shotReady = false;
  const { path, cat, q } = parseHash();
  filter = { cat, q };
  let html = '';
  let title = 'Hearth Ledger — Household Budget';
  if (path === '/transactions') {
    html = transactionsPage(state, filter);
    title = 'Transactions | Hearth Ledger';
  } else if (path === '/budgets') {
    html = budgetsPage(state);
    title = 'Budgets | Hearth Ledger';
  } else if (path === '/goals') {
    html = goalsPage(state);
    title = 'Savings Goals | Hearth Ledger';
  } else if (path === '/bills') {
    html = billsPage(state);
    title = 'Bills | Hearth Ledger';
  } else if (path === '/reports') {
    html = reportsPage(state);
    title = 'Reports | Hearth Ledger';
  } else {
    html = dashboard(state);
    title = 'Hearth Ledger — Household Budget';
  }
  document.title = title;
  app.innerHTML = html;

  // Charts draw after their canvas is in the document.
  if (path === '/' || path === '') {
    const s = monthSummary(state, state.month);
    const slices = CATEGORIES.filter((c) => c.id !== 'savings')
      .map((c) => ({ label: c.label, value: s.byCat[c.id] || 0, color: c.color }))
      .filter((x) => x.value > 0)
      .sort((a, b) => b.value - a.value);
    const donut = document.getElementById('donut');
    if (donut) drawDonut(donut, slices);
  }
  if (path === '/reports') {
    const bars = document.getElementById('bars');
    if (bars) drawBars(bars, sixMonths(state, state.month));
  }
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('current', href === `#${path}`);
    a.setAttribute('aria-current', href === `#${path}` ? 'page' : 'false');
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);

// Delegated controls: month switch, bill toggles, deletes, reset.
app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'month') {
    state.month = btn.dataset.month;
    saveState(state);
    render();
  } else if (action === 'toggle-bill') {
    const paid = btn.getAttribute('aria-pressed') !== 'true';
    setBillPaid(state, btn.dataset.id, paid);
    render();
  } else if (action === 'delete-txn') {
    deleteTransaction(state, btn.dataset.id);
    render();
  } else if (action === 'reset') {
    const fresh = resetState();
    Object.assign(state, fresh);
    render();
  }
});

// Forms: add transaction, filter, budget limits, goal contributions.
app.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'add-txn') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')) * 100) / 100;
    const category = String(data.get('category'));
    const type = String(data.get('type'));
    if (!(amount > 0)) return;
    addTransaction(state, {
      date: String(data.get('date') || `${state.month}-01`),
      desc: String(data.get('desc')).trim().slice(0, 80),
      category: type === 'income' ? 'income' : category,
      type,
      amount,
    });
    render();
    const msg = document.getElementById('add-msg');
    if (msg) msg.textContent = 'Added — the totals on every page already include it.';
  } else if (form.id === 'filter') {
    const data = new FormData(form);
    const params = new URLSearchParams();
    if (data.get('cat')) params.set('cat', String(data.get('cat')));
    if (data.get('q')) params.set('q', String(data.get('q')));
    location.hash = `#/transactions${params.toString() ? `?${params}` : ''}`;
  } else if (form.classList.contains('budget-form')) {
    const data = new FormData(form);
    setBudget(state, form.dataset.cat, Number(data.get('budget')));
    render();
  } else if (form.classList.contains('goal-form')) {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')) * 100) / 100;
    if (amount > 0 && contributeGoal(state, form.dataset.goal, amount)) render();
  }
});

render();
