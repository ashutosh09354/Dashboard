import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { motion } from 'framer-motion'
import {
  IndianRupee,
  Building2,
  Store,
  ArrowLeftRight,
  ShieldCheck,
  Landmark,
  CircleDot,
} from 'lucide-react'

import { StatCard, ChartCard, TransactionTable, QuickActionCard, Button } from '@/components/common'
import { useAuth } from '@/context/AuthContext'
import { formatCurrency, formatNumber } from '@/utils/format'
import { fadeInUp, staggerContainer } from '@/utils/motion'
import {
  adminStats,
  adminRevenueSeries,
  adminMerchantGrowthSeries,
  adminTransactionStatus,
  adminRecentTransactions,
  adminRecentActivities,
} from '@/data/adminData'
import { QUICK_ACTIONS } from '@/data/quickActions'
import { ROLES } from '@/data/roles'

const TONE_HEX = {
  success: '#16A34A',
  danger: '#EF4444',
  warning: '#F59E0B',
}

const transactionColumns = [
  { key: 'id', header: 'ID' },
  { key: 'type', header: 'Type' },
  { key: 'franchise', header: 'Franchise' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'time', header: 'Time' },
]

/**
 * AdminDashboard
 * Route: /admin
 * View-only tier between Super Admin and Franchise — scoped to the
 * franchises/merchants assigned to this Admin, not the whole platform.
 * No global platform settings, no approve/credit/debit actions here;
 * every widget below is read-only, matching the ADMIN permission set
 * in data/roles.js.
 */
function AdminDashboard() {
  const { user } = useAuth()
  const {
    revenue,
    activeFranchises,
    activeMerchants,
    todaysTransactions,
    pendingKyc,
    pendingSettlements,
  } = adminStats
  const totalTransactionCount = adminTransactionStatus.reduce((sum, s) => sum + s.value, 0)

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-xl font-semibold text-text-primary">Admin Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">
          Franchises, merchants and transactions under your assigned network.
        </p>
      </motion.div>

      {/* Welcome card */}
      <motion.div
        variants={fadeInUp}
        className="rounded-2xl bg-sidebar text-white p-6 flex items-center justify-between gap-4 flex-wrap overflow-hidden relative"
      >
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--color-primary), transparent 70%)' }}
        />
        <div className="relative">
          <p className="text-sm text-white/60">Welcome back,</p>
          <p className="text-lg font-semibold mt-0.5">{user?.name ?? 'Admin'}</p>
          <p className="text-xs text-white/50 mt-2 max-w-md">
            You're viewing data for your assigned franchises and merchants only —
            global platform settings stay with Super Admin.
          </p>
        </div>
        <Button variant="primary" size="md" className="relative">View Franchises</Button>
      </motion.div>

      {/* KPI cards */}
      <motion.div variants={staggerContainer} className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-5">
        <motion.div variants={fadeInUp}>
          <StatCard icon={IndianRupee} label="Total Revenue" value={formatCurrency(revenue.value)} delta={revenue.delta} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard icon={Building2} label="Active Franchises" value={formatNumber(activeFranchises.value)} delta={activeFranchises.delta} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard icon={Store} label="Active Merchants" value={formatNumber(activeMerchants.value)} delta={activeMerchants.delta} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard icon={ArrowLeftRight} label="Today's Transactions" value={formatNumber(todaysTransactions.value)} delta={todaysTransactions.delta} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard icon={ShieldCheck} label="Pending KYC" value={formatNumber(pendingKyc.value)} delta={pendingKyc.delta} tone="warning" />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard icon={Landmark} label="Pending Settlements" value={formatNumber(pendingSettlements.value)} delta={pendingSettlements.delta} tone="warning" />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Revenue Overview" subtitle="This Month" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={adminRevenueSeries} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="adminRevenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16D5D8" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#16D5D8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#E7EBF3" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
                tickFormatter={(v) => formatCurrency(v, { compact: true })}
                width={64}
              />
              <Tooltip
                formatter={(value) => [formatCurrency(value), 'Revenue']}
                contentStyle={{ borderRadius: 12, border: '1px solid #E7EBF3', fontSize: 13 }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#11B8C4" strokeWidth={2.5} fill="url(#adminRevenueFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Transaction Status">
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={adminTransactionStatus}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {adminTransactionStatus.map((entry) => (
                    <Cell key={entry.name} fill={TONE_HEX[entry.tone]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [formatNumber(value), name]}
                  contentStyle={{ borderRadius: 12, border: '1px solid #E7EBF3', fontSize: 13 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center pointer-events-none">
              <span className="text-lg font-semibold text-text-primary">{formatNumber(totalTransactionCount)}</span>
              <span className="text-xs text-text-muted">Total</span>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {adminTransactionStatus.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-text-secondary">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: TONE_HEX[entry.tone] }} />
                  {entry.name}
                </span>
                <span className="text-text-primary font-medium">{formatNumber(entry.value)}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <ChartCard title="Merchant Growth" subtitle="Last 6 months">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={adminMerchantGrowthSeries} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} stroke="#E7EBF3" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} width={48} />
              <Tooltip
                formatter={(value) => [formatNumber(value), 'Merchants']}
                contentStyle={{ borderRadius: 12, border: '1px solid #E7EBF3', fontSize: 13 }}
                cursor={{ fill: '#F6F8FC' }}
              />
              <Bar dataKey="merchants" fill="#16D5D8" radius={[8, 8, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      {/* Table + side widgets */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <ChartCard
          title="Recent Transactions"
          action={<Button variant="ghost" size="sm">View all</Button>}
          className="lg:col-span-2"
        >
          <TransactionTable columns={transactionColumns} data={adminRecentTransactions} />
        </ChartCard>

        <div className="space-y-5">
          <ChartCard title="Recent Activities">
            <ul className="space-y-4">
              {adminRecentActivities.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <CircleDot size={14} className="text-primary-dark mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-text-primary leading-snug">{item.text}</p>
                    <p className="text-xs text-text-muted mt-0.5">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ChartCard>

          <ChartCard title="Quick Actions">
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS[ROLES.ADMIN].map((action) => (
                <QuickActionCard key={action.label} icon={action.icon} label={action.label} onClick={() => {}} />
              ))}
            </div>
          </ChartCard>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AdminDashboard
