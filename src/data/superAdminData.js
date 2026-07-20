/**
 * Mock data for the Super Admin dashboard.
 * TEMPORARY — every export here maps 1:1 to a future GET /super-admin/*
 * endpoint. Swap in a real services/superAdminService.js call and this
 * file goes away without touching the page component.
 */

export const superAdminStats = {
  revenue: { value: 24578900, delta: 12.5 },
  activeMerchants: { value: 98765, delta: 10.2 },
  activeFranchises: { value: 1245, delta: 7.6 },
  transactions: { value: 1245789, delta: 8.4 },
  successRate: { value: 98.65, delta: 1.5 },
}

export const revenueSeries = [
  { date: '01 May', revenue: 620000 },
  { date: '06 May', revenue: 780000 },
  { date: '11 May', revenue: 710000 },
  { date: '16 May', revenue: 890000 },
  { date: '21 May', revenue: 1285000 },
  { date: '26 May', revenue: 980000 },
  { date: '31 May', revenue: 1120000 },
]

export const transactionStatus = [
  { name: 'Successful', value: 1225654, tone: 'success' },
  { name: 'Failed', value: 15256, tone: 'danger' },
  { name: 'Pending', value: 4879, tone: 'warning' },
]

export const recentTransactions = [
  { id: 'TXN98451236', type: 'UPI Payment', merchant: 'Goyal Electronics', amount: 1250, status: 'Success', time: '10:30 AM' },
  { id: 'TXN98451235', type: 'BBPS', merchant: 'Patel Medical Store', amount: 2440, status: 'Success', time: '10:29 AM' },
  { id: 'TXN98451234', type: 'AEPS Cash Withdrawal', merchant: 'Sharma General Store', amount: 10000, status: 'Failed', time: '10:28 AM' },
  { id: 'TXN98451233', type: 'DMT', merchant: 'Kirana Store', amount: 5000, status: 'Pending', time: '10:26 AM' },
  { id: 'TXN98451232', type: 'Card Bill Pay', merchant: 'Mohan Super Market', amount: 1500, status: 'Success', time: '10:24 AM' },
]

export const systemHealth = [
  { name: 'API Gateway', status: 'Operational' },
  { name: 'Payment Gateway', status: 'Operational' },
  { name: 'Database', status: 'Operational' },
  { name: 'Server', status: 'Operational' },
]
