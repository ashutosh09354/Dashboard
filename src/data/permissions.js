/**
 * PERMISSIONS
 * Canonical list of permission keys the backend can return on login.
 * UI components should always gate features through these constants —
 * never hardcode a raw string like "wallet.credit" in a component.
 */
export const PERMISSIONS = {
  MERCHANT_VIEW: 'merchant.view',
  WALLET_VIEW: 'wallet.view',
  WALLET_CREDIT: 'wallet.credit',
  WALLET_DEBIT: 'wallet.debit',
  TRANSACTION_VIEW: 'transaction.view',
  TRANSACTION_EXPORT: 'transaction.export',
  REPORT_DOWNLOAD: 'report.download',
  KYC_APPROVE: 'kyc.approve',
  SETTLEMENT_APPROVE: 'settlement.approve',

  // --- Admin role (view-only tier between Super Admin and Franchise) ---
  ADMIN_DASHBOARD_VIEW: 'admin.dashboard.view',
  FRANCHISE_VIEW: 'franchise.view',
  REPORT_VIEW: 'report.view',
  KYC_VIEW: 'kyc.view',
  SETTLEMENT_VIEW: 'settlement.view',
  NOTIFICATION_VIEW: 'notification.view',
}
