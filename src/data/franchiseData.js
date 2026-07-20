/**
 * Mock data for the Franchise dashboard.
 * TEMPORARY — shaped like the future GET /franchise/* response;
 * swap in a real services/franchiseService.js call later.
 */

export const franchiseStats = {
  walletBalance: { value: 245780, delta: null },
  commissionEarned: { value: 25780, delta: 9.6 },
  merchantCount: { value: 128, delta: 8.7 },
  monthlyIncome: { value: 125780, delta: 13.3 },
}

export const merchantGrowthSeries = [
  { month: 'Jan', merchants: 82 },
  { month: 'Feb', merchants: 91 },
  { month: 'Mar', merchants: 97 },
  { month: 'Apr', merchants: 108 },
  { month: 'May', merchants: 119 },
  { month: 'Jun', merchants: 128 },
]

export const franchiseRecentTransactions = [
  { id: 'TXN98451236', type: 'UPI Payment', merchant: 'Goyal Electronics', amount: 1250, status: 'Success', time: '10:30 AM' },
  { id: 'TXN98451235', type: 'BBPS', merchant: 'Patel Medical Store', amount: 2440, status: 'Success', time: '10:29 AM' },
  { id: 'TXN98451234', type: 'DMT', merchant: 'Kirana Store', amount: 5000, status: 'Success', time: '10:28 AM' },
  { id: 'TXN98451233', type: 'AEPS Cash Out', merchant: 'Sharma General Store', amount: 10000, status: 'Failed', time: '10:27 AM' },
]

export const franchiseRecentActivity = [
  { id: 1, text: 'New merchant registered — Goyal Electronics', time: '2 min ago' },
  { id: 2, text: 'KYC approved — Sharma Store', time: '10 min ago' },
  { id: 3, text: 'Settlement completed — ₹60,400', time: '15 min ago' },
  { id: 4, text: 'New merchant added — Rajasthan Distributors', time: '30 min ago' },
]
