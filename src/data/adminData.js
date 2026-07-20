/**
 * Mock data for the Admin dashboard.
 * TEMPORARY — shaped like the future GET /admin/* response; swap in a
 * real services/adminService.js call later without touching the page.
 *
 * Admin sits between Super Admin and Franchise: scoped to the
 * franchises/merchants assigned to them, not the whole platform —
 * numbers here are intentionally smaller than the Super Admin mocks.
 */

export const adminStats = {
  revenue: { value: 6845200, delta: 9.8 },
  activeFranchises: { value: 46, delta: 4.2 },
  activeMerchants: { value: 3120, delta: 6.1 },
  todaysTransactions: { value: 8452, delta: 5.4 },
  pendingKyc: { value: 18, delta: -3.1 },
  pendingSettlements: { value: 7, delta: -1.8 },
}

export const adminRevenueSeries = [
  { date: '01 May', revenue: 168000 },
  { date: '06 May', revenue: 205000 },
  { date: '11 May', revenue: 189000 },
  { date: '16 May', revenue: 231000 },
  { date: '21 May', revenue: 298000 },
  { date: '26 May', revenue: 256000 },
  { date: '31 May', revenue: 274000 },
]

export const adminMerchantGrowthSeries = [
  { month: 'Jan', merchants: 2340 },
  { month: 'Feb', merchants: 2510 },
  { month: 'Mar', merchants: 2688 },
  { month: 'Apr', merchants: 2865 },
  { month: 'May', merchants: 2990 },
  { month: 'Jun', merchants: 3120 },
]

export const adminTransactionStatus = [
  { name: 'Successful', value: 8102, tone: 'success' },
  { name: 'Failed', value: 241, tone: 'danger' },
  { name: 'Pending', value: 109, tone: 'warning' },
]

export const adminRecentTransactions = [
  { id: 'TXN77451236', type: 'UPI Payment', franchise: 'Rajasthan Distributors', amount: 1850, status: 'Success', time: '10:32 AM' },
  { id: 'TXN77451235', type: 'BBPS', franchise: 'Shree Balaji Agency', amount: 3120, status: 'Success', time: '10:28 AM' },
  { id: 'TXN77451234', type: 'AEPS Cash Out', franchise: 'Gupta Distributors', amount: 8000, status: 'Failed', time: '10:21 AM' },
  { id: 'TXN77451233', type: 'DMT', franchise: 'Mahesh Enterprises', amount: 4500, status: 'Pending', time: '10:15 AM' },
  { id: 'TXN77451232', type: 'Card Bill Pay', franchise: 'Sharma Group', amount: 2100, status: 'Success', time: '10:04 AM' },
]

export const adminRecentActivities = [
  { id: 1, text: 'New KYC request submitted — Kirana Store', time: '5 min ago' },
  { id: 2, text: 'Settlement pending review — Gupta Distributors', time: '18 min ago' },
  { id: 3, text: 'Franchise onboarded — Rajasthan Distributors', time: '1 hr ago' },
  { id: 4, text: 'Merchant added under Shree Balaji Agency', time: '2 hr ago' },
]
