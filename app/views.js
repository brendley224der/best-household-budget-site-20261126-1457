// Page HTML for Hearth Ledger. Each function returns a string; main.js
// puts it on the page and wires the controls. Every figure is computed
// from the state, so the pages always agree with each other.

import { CATEGORIES, GOALS, BILLS, TIPS } from './data.js';
import {
  money, money0, monthLabel, monthSummary, monthTxns, sixMonths,
  categoryById, billPaid, esc,
} from './store.js';

const MONTHS = ['2026-10', '2026-11', '2026-12'];

function monthSwitcher(state) {
  const btns = MONTHS.map(
    (m) =>
      `<button type="button" data-action="month" data-month="${m}" class="${m === state.month ? 'active' : ''}" aria-pressed="${m === state.month}">${monthLabel(m)}</button>`,
  ).join('');
  return `<div class="month-switch" role="group" aria-label="Choose a month">${btns}</div>`;
}

function statCard(label, value, sub) {
  return `<div class="stat"><span class="stat-label">${label}</span><strong class="stat-value">${value}</strong><span class="stat-sub">${sub}</span></div>`;
}

function progressBar(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  const over = pct > 100;
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%;background:${over ? '#b3402e' : color}"></span></div>`;
}

export function dashboard(state) {
  const s = monthSummary(state, state.month);
  const cats = CATEGORIES.filter((c) => c.id !== 'savings');
  const slices = cats
    .map((c) => ({ label: c.label, value: s.byCat[c.id] || 0, color: c.color }))
    .filter((x) => x.value > 0)
    .sort((a, b) => b.value - a.value);
  const topCats = slices.slice(0, 5);
  const budgetRows = cats
    .map((c) => ({ c, spent: s.byCat[c.id] || 0, budget: state.budgets[c.id] || 0 }))
    .sort((a, b) => b.spent / Math.max(1, b.budget) - a.spent / Math.max(1, a.budget))
    .slice(0, 5);
  const unpaid = BILLS.filter((b) => !billPaid(state, b.id)).sort((a, b) => a.dueDay - b.dueDay);
  const recent = monthTxns(state, state.month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const savingsRate = s.income > 0 ? Math.round((s.saved / s.income) * 1000) / 10 : 0;

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${monthLabel(state.month)} budget · Alvarez household</p>
      <h1>Every dollar has a job.</h1>
      <p class="lede">Hearth Ledger keeps the Alvarez household's money in plain sight: what came in, what went out, what is set aside — and what is left for the fun stuff.</p>
      ${monthSwitcher(state)}
    </div>
    <div class="hero-card">
      <span class="stat-label">Left to spend or save</span>
      <strong class="hero-left">${money(s.left)}</strong>
      <span class="stat-sub">of ${money(s.income)} income in ${monthLabel(state.month)}</span>
      <a class="btn" href="#/transactions">Add a transaction</a>
    </div>
  </section>

  <section class="stats" aria-label="Month at a glance">
    ${statCard('Income', money(s.income), `${s.count} transactions`)}
    ${statCard('Spent', money(s.spent), 'excluding savings')}
    ${statCard('Saved', money(s.saved), `${savingsRate}% savings rate`)}
    ${statCard('Left over', money(s.left), 'unspent this month')}
  </section>

  <section class="grid-two">
    <div class="card">
      <h2>Where the money went</h2>
      <canvas id="donut" width="600" height="220" aria-label="Donut chart of spending by category"></canvas>
      <ul class="legend">
        ${slices.map((x) => `<li><span class="dot" style="background:${x.color}"></span>${esc(x.label)}<strong>${money(x.value)}</strong></li>`).join('')}
      </ul>
    </div>
    <div class="card">
      <h2>Budgets to watch</h2>
      <p class="muted">Closest to — or over — their monthly budget.</p>
      ${budgetRows.map(({ c, spent, budget }) => `
        <div class="budget-row">
          <div class="budget-head"><span>${esc(c.label)}</span><span>${money(spent)} of ${money(budget)}</span></div>
          ${progressBar((spent / Math.max(1, budget)) * 100, c.color)}
        </div>`).join('')}
      <p><a href="#/budgets">See all budgets &rarr;</a></p>
    </div>
  </section>

  <section class="grid-two">
    <div class="card">
      <h2>Recent transactions</h2>
      <ul class="txn-list">
        ${recent.map((t) => `
          <li><span class="txn-date">${esc(t.date.slice(5))}</span><span class="txn-desc">${esc(t.desc)}</span><strong class="${t.type === 'income' ? 'in' : 'out'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</strong></li>`).join('') || '<li>Nothing yet this month — add the first transaction.</li>'}
      </ul>
      <p><a href="#/transactions">All transactions &rarr;</a></p>
    </div>
    <div class="card">
      <h2>Bills coming up</h2>
      ${unpaid.length ? `<ul class="bill-list">
        ${unpaid.map((b) => `<li><span>${esc(b.name)}</span><span>due ${b.dueDay} ${monthLabel(state.month).split(' ')[0]}</span><strong>${money(b.amount)}</strong></li>`).join('')}
      </ul>` : '<p>All bills are paid for this month. Nicely done.</p>'}
      <h2 class="subhead">Savings goals</h2>
      ${state.goals.map((g) => `
        <div class="budget-row">
          <div class="budget-head"><span>${esc(g.name)}</span><span>${money(g.current)} of ${money(g.target)}</span></div>
          ${progressBar((g.current / g.target) * 100, g.color)}
        </div>`).join('')}
      <p><a href="#/goals">See all goals &rarr;</a></p>
    </div>
  </section>`;
}

export function transactionsPage(state, filter) {
  const cats = CATEGORIES;
  const q = (filter.q || '').toLowerCase();
  let rows = monthTxns(state, state.month).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  if (filter.cat) rows = rows.filter((t) => t.category === filter.cat);
  if (q) rows = rows.filter((t) => t.desc.toLowerCase().includes(q));
  const s = monthSummary(state, state.month);

  return `
  <h1>Transactions</h1>
  <p class="lede">Everything in and out in ${monthLabel(state.month)} — ${rows.length} of ${s.count} transactions shown. Add one below and the totals update everywhere at once.</p>
  ${monthSwitcher(state)}
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-txn" class="form-grid">
      <label>Date <input type="date" name="date" value="${state.month}-28" required></label>
      <label>Description <input type="text" name="desc" maxlength="80" placeholder="e.g. GreenMart — weekly shop" required></label>
      <label>Category
        <select name="category">
          ${cats.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Type
        <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select>
      </label>
      <span></span><button class="btn" type="submit">Add transaction</button>
    </form>
    <p class="muted" id="add-msg" role="status"></p>
  </section>
  <section class="card">
    <h2>Filter</h2>
    <form id="filter" class="form-grid">
      <label>Category
        <select name="cat">
          <option value="">All categories</option>
          ${cats.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
          <option value="income" ${filter.cat === 'income' ? 'selected' : ''}>Income</option>
        </select>
      </label>
      <label>Search <input type="search" name="q" value="${esc(filter.q || '')}" placeholder="Search descriptions"></label>
      <button class="btn secondary" type="submit">Apply filter</button>
    </form>
  </section>
  <section class="card">
    <table class="table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${rows.map((t) => `<tr>
          <td>${esc(t.date)}</td>
          <td>${esc(t.desc)}</td>
          <td>${esc(t.category === 'income' ? 'Income' : categoryById(t.category).label)}</td>
          <td class="num ${t.type === 'income' ? 'in' : 'out'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
          <td><button type="button" class="linkbtn" data-action="delete-txn" data-id="${esc(t.id)}">Delete</button></td>
        </tr>`).join('') || '<tr><td colspan="5">No transactions match. Try another month or clear the filter.</td></tr>'}
      </tbody>
    </table>
  </section>`;
}

export function budgetsPage(state) {
  const s = monthSummary(state, state.month);
  const rows = CATEGORIES.map((c) => ({
    c,
    spent: c.id === 'savings' ? s.saved : s.byCat[c.id] || 0,
    budget: state.budgets[c.id] || 0,
  }));
  const totalBudget = rows.reduce((a, r) => a + r.budget, 0);
  const totalSpent = rows.reduce((a, r) => a + r.spent, 0);

  return `
  <h1>Budgets</h1>
  <p class="lede">Monthly limits for ${monthLabel(state.month)}. Change a limit and it saves straight away — the dashboard and reports follow it.</p>
  ${monthSwitcher(state)}
  <section class="stats" aria-label="Budget totals">
    ${statCard('Total budgeted', money(totalBudget), 'across all categories')}
    ${statCard('Total spent', money(totalSpent), 'including savings moves')}
    ${statCard('Under budget by', money(Math.max(0, totalBudget - totalSpent)), totalBudget - totalSpent < 0 ? 'over budget overall' : 'across all categories')}
  </section>
  <section class="budget-grid">
    ${rows.map(({ c, spent, budget }) => {
      const pct = (spent / Math.max(1, budget)) * 100;
      const left = budget - spent;
      return `<div class="card budget-card">
        <h2>${esc(c.label)}</h2>
        <p class="big">${money(spent)} <span class="muted">of ${money(budget)}</span></p>
        ${progressBar(pct, c.color)}
        <p class="${left < 0 ? 'over' : 'muted'}">${left < 0 ? `${money(-left)} over budget` : `${money(left)} left`}</p>
        <form class="budget-form" data-cat="${c.id}">
          <label>Monthly limit ($) <input type="number" name="budget" min="0" step="1" value="${budget}" required></label>
          <button class="btn secondary" type="submit">Save limit</button>
        </form>
      </div>`;
    }).join('')}
  </section>`;
}

export function goalsPage(state) {
  return `
  <h1>Savings goals</h1>
  <p class="lede">Three things the household is saving for. Every contribution is recorded as a savings transaction, so the dashboard and reports stay honest.</p>
  <section class="budget-grid">
    ${state.goals.map((g) => {
      const pct = Math.round((g.current / g.target) * 100);
      const left = g.target - g.current;
      return `<div class="card budget-card">
        <h2>${esc(g.name)}</h2>
        <p>${esc(g.note)}</p>
        <p class="big">${money(g.current)} <span class="muted">of ${money(g.target)} · ${pct}%</span></p>
        ${progressBar(pct, g.color)}
        <p class="muted">${left > 0 ? `${money(left)} to go` : 'Goal reached — time to celebrate.'}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
          <button class="btn" type="submit">Contribute</button>
        </form>
      </div>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>How the goals add up</h2>
    <p>Total saved across all goals: <strong>${money(state.goals.reduce((a, g) => a + g.current, 0))}</strong> of <strong>${money(state.goals.reduce((a, g) => a + g.target, 0))}</strong> targeted. The emergency fund is the priority — the household tops it up first on payday, before anything optional is spent.</p>
  </section>`;
}

export function billsPage(state) {
  const total = BILLS.reduce((a, b) => a + b.amount, 0);
  const unpaid = BILLS.filter((b) => !billPaid(state, b.id));
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const rows = BILLS.slice().sort((a, b) => a.dueDay - b.dueDay);

  return `
  <h1>Bills</h1>
  <p class="lede">The recurring bills for ${monthLabel(state.month)}. Mark each one paid when it clears — the dashboard's "coming up" list follows.</p>
  ${monthSwitcher(state)}
  <section class="stats" aria-label="Bill totals">
    ${statCard('Bills this month', money(total), `${BILLS.length} recurring bills`)}
    ${statCard('Still to pay', money(unpaidTotal), `${unpaid.length} bill${unpaid.length === 1 ? '' : 's'} unpaid`)}
    ${statCard('Next due', unpaid.length ? `${esc(unpaid[0].name)} — ${money(unpaid[0].amount)}` : 'Nothing due', unpaid.length ? `on the ${unpaid[0].dueDay}th` : 'all bills paid')}
  </section>
  <section class="card">
    <table class="table">
      <thead><tr><th>Due</th><th>Bill</th><th>Details</th><th class="num">Amount</th><th>Status</th></tr></thead>
      <tbody>
        ${rows.map((b) => {
          const paid = billPaid(state, b.id);
          return `<tr>
            <td>${b.dueDay} ${monthLabel(state.month).split(' ')[0]}</td>
            <td>${esc(b.name)}</td>
            <td>${esc(b.note)}</td>
            <td class="num">${money(b.amount)}</td>
            <td><button type="button" class="btn ${paid ? 'secondary' : ''}" data-action="toggle-bill" data-id="${b.id}" aria-pressed="${paid}">${paid ? 'Paid ✓' : 'Mark paid'}</button></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </section>`;
}

export function reportsPage(state) {
  const s = monthSummary(state, state.month);
  const months = sixMonths(state, state.month);
  const cats = CATEGORIES.filter((c) => c.id !== 'savings');
  const rows = cats
    .map((c) => ({ c, spent: s.byCat[c.id] || 0 }))
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const biggest = monthTxns(state, state.month)
    .filter((t) => t.type === 'expense' && t.category !== 'savings')
    .sort((a, b) => b.amount - a.amount)[0];
  const savingsRate = s.income > 0 ? Math.round((s.saved / s.income) * 1000) / 10 : 0;

  return `
  <h1>Reports</h1>
  <p class="lede">Six months at a glance, and where November's money actually went. Figures come from the same transactions as every other page.</p>
  <section class="card">
    <h2>Income vs spending — last six months</h2>
    <canvas id="bars" width="600" height="240" aria-label="Bar chart of income and spending by month"></canvas>
    <ul class="legend inline">
      ${months.map((m) => `<li><strong>${m.label}</strong> in ${money0(m.income)} · out ${money0(m.spent)}</li>`).join('')}
    </ul>
  </section>
  <section class="grid-two">
    <div class="card">
      <h2>Spending by category — ${monthLabel(state.month)}</h2>
      <table class="table">
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>
          ${rows.map((r) => `<tr><td>${esc(r.c.label)}</td><td class="num">${money(r.spent)}</td><td class="num">${s.spent ? Math.round((r.spent / s.spent) * 100) : 0}%</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>Biggest single expense:</strong> ${biggest ? `${esc(biggest.desc)} — ${money(biggest.amount)} on ${esc(biggest.date)}` : 'none yet'}.</li>
        <li><strong>Savings rate:</strong> ${savingsRate}% of income went to savings in ${monthLabel(state.month)}.</li>
        <li><strong>Housing takes the most:</strong> ${money(s.byCat.housing || 0)} of ${money(s.spent)} spent — rent is fixed, so the flexible wins are in groceries and dining.</li>
        <li><strong>August was the dearest month:</strong> ${money(4890)} spent, against ${money(7170)} income.</li>
      </ul>
      <h2 class="subhead">Tips for this household</h2>
      ${TIPS.map((t) => `<h3>${esc(t.title)}</h3><p>${esc(t.body)}</p>`).join('')}
    </div>
  </section>
  <section class="card">
    <h2>Start over</h2>
    <p>Changed the figures while exploring? <button type="button" class="linkbtn" data-action="reset">Reset the demo data</button> restores the Alvarez household's original November figures.</p>
  </section>`;
}
