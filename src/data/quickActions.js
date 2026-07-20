import { UserPlus, Building2, ShieldCheck, FileDown, Wallet, FileBarChart, QrCode, CreditCard, Receipt, Smartphone, ShieldPlus, Landmark } from 'lucide-react'
import { ROLES } from './roles'

/**
 * Per-role "Quick Actions" / "Quick Services" grid shown on each dashboard.
 * `onClick` handlers are wired up once the relevant pages/modals exist —
 * for now these are inert placeholders.
 */
export const QUICK_ACTIONS = {
  [ROLES.SUPER_ADMIN]: [
    { label: 'Add Merchant', icon: UserPlus },
    { label: 'Add Franchise', icon: Building2 },
    { label: 'Approve KYC', icon: ShieldCheck },
    { label: 'Download Report', icon: FileDown },
  ],
  [ROLES.ADMIN]: [
    { label: 'View Franchises', icon: Building2 },
    { label: 'View KYC Requests', icon: ShieldCheck },
    { label: 'View Settlements', icon: Landmark },
    { label: 'Download Report', icon: FileDown },
  ],
  [ROLES.FRANCHISE]: [
    { label: 'Add Merchant', icon: UserPlus },
    { label: 'Merchant KYC', icon: ShieldCheck },
    { label: 'Wallet Statement', icon: Wallet },
    { label: 'Commission Report', icon: FileBarChart },
  ],
  [ROLES.MERCHANT]: [
    { label: 'QR Payment', icon: QrCode },
    { label: 'Credit Card Bill', icon: CreditCard },
    { label: 'BBPS', icon: Receipt },
    { label: 'Recharge', icon: Smartphone },
    { label: 'Insurance', icon: ShieldPlus },
  ],
}
