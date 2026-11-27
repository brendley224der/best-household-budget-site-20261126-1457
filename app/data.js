// Seed data for Hearth Ledger: the Alvarez household's budget.
// Everything here is invented sample data for November and October 2026.
// Amounts are in US dollars. Transactions are the source of truth: every
// total the site shows is computed from these rows, so the figures agree.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: ['Maya', 'Tom', 'Leo (9)', 'June (6)'],
  month: '2026-11',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#4a9b6d', budget: 720 },
  { id: 'dining', label: 'Dining out', color: '#d9a441', budget: 220 },
  { id: 'transport', label: 'Transport', color: '#5b7fa6', budget: 310 },
  { id: 'utilities', label: 'Utilities', color: '#7a6aa8', budget: 285 },
  { id: 'kids', label: 'Kids & school', color: '#c96f4a', budget: 260 },
  { id: 'health', label: 'Health', color: '#3e8e8a', budget: 180 },
  { id: 'fun', label: 'Fun & leisure', color: '#b85c8a', budget: 200 },
  { id: 'subscriptions', label: 'Subscriptions', color: '#8a8f98', budget: 64 },
  { id: 'clothing', label: 'Clothing', color: '#a8763e', budget: 120 },
  { id: 'savings', label: 'Savings', color: '#2f6b4f', budget: 900 },
  { id: 'other', label: 'Other', color: '#9aa0a6', budget: 150 },
];

// type: 'income' | 'expense'. Savings moves are expenses in the savings category.
export const TRANSACTIONS = [
  // ---- November 2026: income ----
  { id: 't-nov-01', date: '2026-11-01', desc: 'Maya — teaching salary', category: 'income', type: 'income', amount: 3900.0 },
  { id: 't-nov-02', date: '2026-11-01', desc: 'Tom — plumbing salary', category: 'income', type: 'income', amount: 2950.0 },
  { id: 't-nov-03', date: '2026-11-07', desc: 'Tom — weekend call-out jobs', category: 'income', type: 'income', amount: 185.0 },
  { id: 't-nov-04', date: '2026-11-21', desc: 'Tom — weekend call-out jobs', category: 'income', type: 'income', amount: 135.0 },
  // ---- November 2026: housing & utilities ----
  { id: 't-nov-05', date: '2026-11-01', desc: 'Monthly rent', category: 'housing', type: 'expense', amount: 1850.0 },
  { id: 't-nov-06', date: '2026-11-12', desc: 'City power — November bill', category: 'utilities', type: 'expense', amount: 132.4 },
  { id: 't-nov-07', date: '2026-11-08', desc: 'Home internet', category: 'utilities', type: 'expense', amount: 69.0 },
  { id: 't-nov-08', date: '2026-11-15', desc: 'Water bill', category: 'utilities', type: 'expense', amount: 54.1 },
  { id: 't-nov-09', date: '2026-11-21', desc: 'Mobile plan — Maya', category: 'utilities', type: 'expense', amount: 42.0 },
  // ---- November 2026: groceries ----
  { id: 't-nov-10', date: '2026-11-02', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 148.6 },
  { id: 't-nov-11', date: '2026-11-09', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 162.35 },
  { id: 't-nov-12', date: '2026-11-16', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 139.8 },
  { id: 't-nov-13', date: '2026-11-23', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 121.65 },
  { id: 't-nov-14', date: '2026-11-05', desc: 'Corner bakery & deli', category: 'groceries', type: 'expense', amount: 28.4 },
  { id: 't-nov-15', date: '2026-11-19', desc: 'Farmers market', category: 'groceries', type: 'expense', amount: 34.9 },
  // ---- November 2026: dining, transport ----
  { id: 't-nov-16', date: '2026-11-06', desc: 'Pizza night — family', category: 'dining', type: 'expense', amount: 46.5 },
  { id: 't-nov-17', date: '2026-11-14', desc: 'Lunch with friends', category: 'dining', type: 'expense', amount: 38.2 },
  { id: 't-nov-18', date: '2026-11-20', desc: 'Takeaway noodles', category: 'dining', type: 'expense', amount: 31.75 },
  { id: 't-nov-19', date: '2026-11-27', desc: 'Thanksgiving dinner groceries top-up', category: 'dining', type: 'expense', amount: 52.3 },
  { id: 't-nov-20', date: '2026-11-03', desc: 'Fuel — family car', category: 'transport', type: 'expense', amount: 58.0 },
  { id: 't-nov-21', date: '2026-11-17', desc: 'Fuel — family car', category: 'transport', type: 'expense', amount: 61.5 },
  { id: 't-nov-22', date: '2026-11-10', desc: 'Bus passes — Maya & Tom', category: 'transport', type: 'expense', amount: 74.0 },
  { id: 't-nov-23', date: '2026-11-24', desc: 'Car wash & oil top-up', category: 'transport', type: 'expense', amount: 42.8 },
  // ---- November 2026: kids, health, fun, clothing, subscriptions, other ----
  { id: 't-nov-24', date: '2026-11-04', desc: 'Leo — football club fees', category: 'kids', type: 'expense', amount: 65.0 },
  { id: 't-nov-25', date: '2026-11-11', desc: 'June — school supplies', category: 'kids', type: 'expense', amount: 41.9 },
  { id: 't-nov-26', date: '2026-11-18', desc: 'Kids — winter coats (2)', category: 'clothing', type: 'expense', amount: 88.5 },
  { id: 't-nov-27', date: '2026-11-13', desc: 'Pharmacy — prescriptions', category: 'health', type: 'expense', amount: 24.6 },
  { id: 't-nov-28', date: '2026-11-22', desc: 'Dentist check-up — June', category: 'health', type: 'expense', amount: 45.0 },
  { id: 't-nov-29', date: '2026-11-07', desc: 'Cinema — family film', category: 'fun', type: 'expense', amount: 52.0 },
  { id: 't-nov-30', date: '2026-11-15', desc: 'Board game night supplies', category: 'fun', type: 'expense', amount: 27.95 },
  { id: 't-nov-31', date: '2026-11-25', desc: 'Streaming bundle', category: 'subscriptions', type: 'expense', amount: 24.99 },
  { id: 't-nov-32', date: '2026-11-25', desc: 'Music streaming', category: 'subscriptions', type: 'expense', amount: 11.99 },
  { id: 't-nov-33', date: '2026-11-25', desc: 'Cloud storage', category: 'subscriptions', type: 'expense', amount: 9.99 },
  { id: 't-nov-34', date: '2026-11-09', desc: 'Birthday gift — Grandma', category: 'other', type: 'expense', amount: 38.0 },
  { id: 't-nov-35', date: '2026-11-26', desc: 'Household repairs — tap washer', category: 'other', type: 'expense', amount: 16.5 },
  // ---- November 2026: savings moves ----
  { id: 't-nov-36', date: '2026-11-01', desc: 'To emergency fund', category: 'savings', type: 'expense', amount: 500.0 },
  { id: 't-nov-37', date: '2026-11-01', desc: 'To holiday fund', category: 'savings', type: 'expense', amount: 250.0 },
  { id: 't-nov-38', date: '2026-11-15', desc: 'To car deposit fund', category: 'savings', type: 'expense', amount: 150.0 },
  // ---- October 2026 (for month switching + reports) ----
  { id: 't-oct-01', date: '2026-10-01', desc: 'Maya — teaching salary', category: 'income', type: 'income', amount: 3900.0 },
  { id: 't-oct-02', date: '2026-10-01', desc: 'Tom — plumbing salary', category: 'income', type: 'income', amount: 2950.0 },
  { id: 't-oct-03', date: '2026-10-01', desc: 'Monthly rent', category: 'housing', type: 'expense', amount: 1850.0 },
  { id: 't-oct-04', date: '2026-10-05', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 171.2 },
  { id: 't-oct-05', date: '2026-10-12', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 158.9 },
  { id: 't-oct-06', date: '2026-10-19', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 149.4 },
  { id: 't-oct-07', date: '2026-10-26', desc: 'GreenMart — weekly shop', category: 'groceries', type: 'expense', amount: 166.75 },
  { id: 't-oct-08', date: '2026-10-10', desc: 'City power — October bill', category: 'utilities', type: 'expense', amount: 118.6 },
  { id: 't-oct-09', date: '2026-10-08', desc: 'Home internet', category: 'utilities', type: 'expense', amount: 69.0 },
  { id: 't-oct-10', date: '2026-10-14', desc: 'Fuel — family car', category: 'transport', type: 'expense', amount: 64.2 },
  { id: 't-oct-11', date: '2026-10-28', desc: 'Fuel — family car', category: 'transport', type: 'expense', amount: 57.8 },
  { id: 't-oct-12', date: '2026-10-17', desc: 'Dinner out — anniversary', category: 'dining', type: 'expense', amount: 86.4 },
  { id: 't-oct-13', date: '2026-10-22', desc: 'Leo — school trip', category: 'kids', type: 'expense', amount: 48.0 },
  { id: 't-oct-14', date: '2026-10-31', desc: 'Halloween costumes', category: 'fun', type: 'expense', amount: 63.5 },
  { id: 't-oct-15', date: '2026-10-01', desc: 'To emergency fund', category: 'savings', type: 'expense', amount: 500.0 },
  { id: 't-oct-16', date: '2026-10-01', desc: 'To holiday fund', category: 'savings', type: 'expense', amount: 250.0 },
];

// Monthly summaries for June–September 2026 (reports chart). October and
// November are computed from TRANSACTIONS above, so they always agree.
export const PAST_MONTHS = [
  { month: '2026-06', label: 'Jun', income: 7010, spent: 4180 },
  { month: '2026-07', label: 'Jul', income: 7170, spent: 4425 },
  { month: '2026-08', label: 'Aug', income: 7170, spent: 4890 },
  { month: '2026-09', label: 'Sep', income: 7095, spent: 4210 },
];

export const GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', note: 'Six months of essentials, for the unexpected.', target: 10000, current: 6400, color: '#2f6b4f' },
  { id: 'g-holiday', name: 'Summer holiday', note: 'Two weeks by the coast next July.', target: 2400, current: 1150, color: '#d9a441' },
  { id: 'g-car', name: 'New car deposit', note: 'Replace the old hatchback before next winter.', target: 8000, current: 2300, color: '#5b7fa6' },
];

export const BILLS = [
  { id: 'b-rent', name: 'Rent', amount: 1850.0, dueDay: 1, note: 'Paid by bank transfer', paidNov: true },
  { id: 'b-power', name: 'City power', amount: 132.4, dueDay: 12, note: 'Varies with the season', paidNov: true },
  { id: 'b-internet', name: 'Home internet', amount: 69.0, dueDay: 8, note: 'Fibre 500 Mbps', paidNov: true },
  { id: 'b-water', name: 'Water', amount: 54.1, dueDay: 15, note: 'Quarterly meter read', paidNov: true },
  { id: 'b-phone', name: 'Mobile — Maya', amount: 42.0, dueDay: 21, note: 'Includes the kids’ tablet SIM', paidNov: false },
  { id: 'b-gym', name: 'Gym — Tom', amount: 45.0, dueDay: 5, note: 'Off-peak membership', paidNov: true },
  { id: 'b-insurance', name: 'Home insurance', amount: 38.5, dueDay: 28, note: 'Annual policy, paid monthly', paidNov: false },
  { id: 'b-stream', name: 'Streaming bundle', amount: 24.99, dueDay: 25, note: 'Films + sport', paidNov: true },
];

export const TIPS = [
  { title: 'Groceries are your biggest flexible cost', body: 'You spent $635.70 on groceries in November — $84 under budget. A weekly shop list and one no-spend day a week would bank about $60 a month.' },
  { title: 'Dining out is trending down', body: 'November dining was $169.75, down from $86.40 on one October night out alone. Cooking the Friday pizza at home saved roughly $25 a week.' },
  { title: 'Your savings rate is 12.6%', body: 'You moved $900 to savings in November. Raising the emergency-fund transfer by $100 would still leave over $2,200 unspent.' },
  { title: 'Two bills land in the last week', body: 'The mobile plan ($42.00, 21st) and home insurance ($38.50, 28th) are still unpaid. Mark them paid from the Bills page when they clear.' },
];
