// State for Hearth Ledger: loads the seed data, keeps every change the
// household makes in localStorage, and computes the monthly figures the
// pages show. Nothing here touches the network.

import { CATEGORIES, TRANSACTIONS, GOALS, BILLS, PAST_MONTHS, HOUSEHOLD } from './data.js';

const KEY = 'hearth-ledger-v1';

function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

function seed() {
  return {
    transactions: clone(TRANSACTIONS),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: clone(GOALS),
    billsPaid: Object.fromEntries(BILLS.map((b) => [`${HOUSEHOLD.month}:${b.id}`, b.paidNov])),
    month: HOUSEHOLD.month,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const s = JSON.parse(raw);
    if (!Array.isArray(s.transactions) || !s.budgets) return seed();
    return s;
  } catch {
    return seed();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private browsing or a full store: the site still works for the session.
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
  return seed();
}

export const money = (n) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const money0 = (n) => '$' + Math.round(Number(n)).toLocaleString('en-US');

export function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function monthTxns(state, ym) {
  return state.transactions.filter((t) => t.date.startsWith(ym));
}

export function monthSummary(state, ym) {
  const txns = monthTxns(state, ym);
  let income = 0;
  let spent = 0;
  let saved = 0;
  const byCat = {};
  for (const t of txns) {
    if (t.type === 'income') {
      income += t.amount;
    } else if (t.category === 'savings') {
      saved += t.amount;
    } else {
      spent += t.amount;
      byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    }
  }
  return { income, spent, saved, left: income - spent - saved, byCat, count: txns.length };
}

// Six months ending at ym, for the reports chart: past months come from the
// seed summaries, the current and previous month from the transactions.
export function sixMonths(state, ym) {
  const [y, m] = ym.split('-').map(Number);
  const out = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(Date.UTC(y, m - 1 - i, 1));
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
    const past = PAST_MONTHS.find((p) => p.month === key);
    if (past) {
      out.push({ month: key, label, income: past.income, spent: past.spent });
    } else {
      const s = monthSummary(state, key);
      out.push({ month: key, label, income: s.income, spent: s.spent + s.saved });
    }
  }
  return out;
}

export function addTransaction(state, txn) {
  const id = `t-user-${Date.now().toString(36)}`;
  state.transactions.push({ id, ...txn });
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, catId, amount) {
  state.budgets[catId] = Math.max(0, Math.round(amount * 100) / 100);
  saveState(state);
}

export function contributeGoal(state, goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal || !(amount > 0)) return false;
  goal.current = Math.round((goal.current + amount) * 100) / 100;
  state.transactions.push({
    id: `t-user-${Date.now().toString(36)}`,
    date: state.month + '-28',
    desc: `To ${goal.name.toLowerCase()}`,
    category: 'savings',
    type: 'expense',
    amount: Math.round(amount * 100) / 100,
  });
  saveState(state);
  return true;
}

export function setBillPaid(state, billId, paid) {
  state.billsPaid[`${state.month}:${billId}`] = paid;
  saveState(state);
}

export function billPaid(state, billId) {
  return state.billsPaid[`${state.month}:${billId}`] === true;
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#9aa0a6' };
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
