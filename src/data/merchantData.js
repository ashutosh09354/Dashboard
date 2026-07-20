/**
 * Mock data for the Merchant dashboard.
 * TEMPORARY — shaped like the future GET /merchant/* response;
 * swap in a real services/merchantService.js call later.
 */

export const merchantStats = {
  walletBalance: { value: 45780, delta: null },
  todaysCollection: { value: 12450, delta: 8.5 },
  todaysTransactions: { value: 32, delta: 6.2 },
}

export const merchantRecentTransactions = [
  { id: 'TXN98451236', type: 'UPI Payment', amount: 1250, status: 'Success', time: '10:30 AM' },
  { id: 'TXN98451235', type: 'Mobile Recharge', amount: 299, status: 'Success', time: '10:15 AM' },
  { id: 'TXN98451234', type: 'Card Bill Pay', amount: 2500, status: 'Success', time: '09:45 AM' },
  { id: 'TXN98451233', type: 'AEPS Cash Out', amount: 5000, status: 'Failed', time: '09:30 AM' },
  { id: 'TXN98451232', type: 'BBPS Payment', amount: 1150, status: 'Success', time: '09:10 AM' },
]

export const settlementStatus = {
  lastSettlement: { date: '16 Jul 2026', amount: 38450, status: 'Success' },
  nextSettlement: { date: '18 Jul 2026', amount: 12450, status: 'Pending' },
  recent: [
    { id: 'SETTS2478', date: '15 Jul 2026', amount: 15780, status: 'Success' },
    { id: 'SETTS2477', date: '13 Jul 2026', amount: 12450, status: 'Success' },
    { id: 'SETTS2476', date: '10 Jul 2026', amount: 10230, status: 'Success' },
  ],
}
