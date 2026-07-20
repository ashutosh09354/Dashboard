import {
  LayoutDashboard,
  Building2,
  Store,
  ArrowLeftRight,
  Landmark,
  ShieldCheck,
  Headphones,
  FileBarChart,
  Settings,
  Wallet,
  Percent,
  Bell,
} from 'lucide-react'
import { ROLES } from './roles'
import { PERMISSIONS } from './permissions'

/**
 * NAVIGATION
 * Per-role sidebar menus. Each item can optionally declare a
 * `permission` — Sidebar hides the item if the logged-in user's
 * permissions don't include it. Items without a `permission` are
 * shown to everyone with that role (e.g. "Dashboard").
 *
 * `path` is left unset for items that don't have a page yet
 * (built in later phases) — Sidebar renders those as disabled.
 */
export const NAVIGATION = {
  [ROLES.SUPER_ADMIN]: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/super-admin' },
    { label: 'Franchises', icon: Building2, permission: PERMISSIONS.MERCHANT_VIEW },
    { label: 'Merchants', icon: Store, permission: PERMISSIONS.MERCHANT_VIEW },
    { label: 'Transactions', icon: ArrowLeftRight, permission: PERMISSIONS.TRANSACTION_VIEW },
    { label: 'Settlements', icon: Landmark, permission: PERMISSIONS.SETTLEMENT_APPROVE },
    { label: 'KYC Approvals', icon: ShieldCheck, permission: PERMISSIONS.KYC_APPROVE },
    { label: 'Support Tickets', icon: Headphones },
    { label: 'Reports', icon: FileBarChart, permission: PERMISSIONS.REPORT_DOWNLOAD },
    { label: 'Settings', icon: Settings },
  ],
  [ROLES.ADMIN]: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin', permission: PERMISSIONS.ADMIN_DASHBOARD_VIEW },
    { label: 'Franchises', icon: Building2, permission: PERMISSIONS.FRANCHISE_VIEW },
    { label: 'Merchants', icon: Store, permission: PERMISSIONS.MERCHANT_VIEW },
    { label: 'Transactions', icon: ArrowLeftRight, permission: PERMISSIONS.TRANSACTION_VIEW },
    { label: 'Wallet', icon: Wallet, permission: PERMISSIONS.WALLET_VIEW },
    { label: 'Reports', icon: FileBarChart, permission: PERMISSIONS.REPORT_VIEW },
    { label: 'KYC', icon: ShieldCheck, permission: PERMISSIONS.KYC_VIEW },
    { label: 'Settlements', icon: Landmark, permission: PERMISSIONS.SETTLEMENT_VIEW },
    { label: 'Notifications', icon: Bell, permission: PERMISSIONS.NOTIFICATION_VIEW },
    { label: 'Settings', icon: Settings },
  ],
  [ROLES.FRANCHISE]: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/franchise' },
    { label: 'Merchants', icon: Store, permission: PERMISSIONS.MERCHANT_VIEW },
    { label: 'KYC Management', icon: ShieldCheck },
    { label: 'Transactions', icon: ArrowLeftRight, permission: PERMISSIONS.TRANSACTION_VIEW },
    { label: 'Wallet & Settlements', icon: Wallet, permission: PERMISSIONS.WALLET_VIEW },
    { label: 'Commission', icon: Percent },
    { label: 'Reports', icon: FileBarChart, permission: PERMISSIONS.REPORT_DOWNLOAD },
    { label: 'Support Tickets', icon: Headphones },
    { label: 'Settings', icon: Settings },
  ],
  [ROLES.MERCHANT]: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/merchant' },
    { label: 'Wallet', icon: Wallet, permission: PERMISSIONS.WALLET_VIEW },
    { label: 'Transactions', icon: ArrowLeftRight, permission: PERMISSIONS.TRANSACTION_VIEW },
    { label: 'Settlements', icon: Landmark },
    { label: 'Reports', icon: FileBarChart },
    { label: 'Support Tickets', icon: Headphones },
    { label: 'Settings', icon: Settings },
  ],
}

export const ROLE_LABEL = {
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.ADMIN]: 'Admin',
  [ROLES.FRANCHISE]: 'Franchise Partner',
  [ROLES.MERCHANT]: 'Merchant',
}
