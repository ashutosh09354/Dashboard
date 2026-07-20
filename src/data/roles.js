import { PERMISSIONS } from './permissions'

/**
 * ROLES
 * The portal roles. Kept as string constants (not enums —
 * this project is plain JavaScript) so they can be compared safely
 * against whatever the backend returns.
 *
 * Hierarchy (view scope narrows going down):
 * Super Admin → Admin → Franchise → Merchant
 */
export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  FRANCHISE: 'FRANCHISE',
  MERCHANT: 'MERCHANT',
}

/**
 * Where each role lands after login. Single source of truth,
 * consumed by LoginPage and ProtectedRoute.
 */
export const ROLE_HOME_ROUTE = {
  [ROLES.SUPER_ADMIN]: '/super-admin',
  [ROLES.ADMIN]: '/admin',
  [ROLES.FRANCHISE]: '/franchise',
  [ROLES.MERCHANT]: '/merchant',
}

/**
 * DEMO_USERS
 * ---------------------------------------------------------------
 * TEMPORARY — for local development only, until the real backend
 * auth endpoint exists. authService.js reads from this list when
 * VITE_API_BASE_URL is not reachable / not configured.
 * Delete this file's contents (not the file) once real login is live.
 * ---------------------------------------------------------------
 */
export const DEMO_USERS = [
  {
    email: 'superadmin@abheepay.com',
    password: 'Password@123',
    role: ROLES.SUPER_ADMIN,
    name: 'Super Admin',
    permissions: Object.values(PERMISSIONS), // full access
  },
  {
    email: 'franchise@abheepay.com',
    password: 'Password@123',
    role: ROLES.FRANCHISE,
    name: 'Franchise User',
    permissions: [
      PERMISSIONS.MERCHANT_VIEW,
      PERMISSIONS.WALLET_VIEW,
      PERMISSIONS.TRANSACTION_VIEW,
      PERMISSIONS.TRANSACTION_EXPORT,
      PERMISSIONS.REPORT_DOWNLOAD,
    ],
  },
  {
    email: 'admin@abheepay.com',
    password: 'Password@123',
    role: ROLES.ADMIN,
    name: 'Admin User',
    // View-only tier: no wallet.credit/debit, no kyc.approve, no
    // settlement.approve, no global platform settings — deliberately
    // narrower than Super Admin's full permission set.
    permissions: [
      PERMISSIONS.ADMIN_DASHBOARD_VIEW,
      PERMISSIONS.FRANCHISE_VIEW,
      PERMISSIONS.MERCHANT_VIEW,
      PERMISSIONS.WALLET_VIEW,
      PERMISSIONS.TRANSACTION_VIEW,
      PERMISSIONS.TRANSACTION_EXPORT,
      PERMISSIONS.REPORT_VIEW,
      PERMISSIONS.REPORT_DOWNLOAD,
      PERMISSIONS.KYC_VIEW,
      PERMISSIONS.SETTLEMENT_VIEW,
      PERMISSIONS.NOTIFICATION_VIEW,
    ],
  },
  {
    email: 'merchant@abheepay.com',
    password: 'Password@123',
    role: ROLES.MERCHANT,
    name: 'Merchant User',
    permissions: [
      PERMISSIONS.WALLET_VIEW,
      PERMISSIONS.TRANSACTION_VIEW,
    ],
  },
]
