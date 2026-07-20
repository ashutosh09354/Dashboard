import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { motion } from 'framer-motion'
import { IndianRupee, Store, Building2, ArrowLeftRight, CheckCircle2 } from 'lucide-react'

import { StatCard, ChartCard, TransactionTable, QuickActionCard, Button } from '@/components/common'
import { formatCurrency, formatNumber } from '@/utils/format'
import { fadeInUp, staggerContainer } from '@/utils/motion'
import {
  superAdminStats,
  revenueSeries,
  transactionStatus,
  recentTransactions,
  systemHealth,
} from '@/data/superAdminData'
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
  { key: 'merchant', header: 'Merchant' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'time', header: 'Time' },
]

function SuperAdminDashboard() {
  const { revenue, activeMerchants, activeFranchises, transactions, successRate } = superAdminStats
  const totalTransactionCount = transactionStatus.reduce((sum, s) => sum + s.value, 0)

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={fadeInUp}>
        <h1 className="text-xl font-semibold text-text-primary">Super Admin Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">
          Network-wide revenue, merchants, franchises and transaction health.
        </p>
      </motion.div>

      {/* Stat cards */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 gap-5"
      >
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={IndianRupee}
            label="Total Revenue"
            value={formatCurrency(revenue.value)}
            delta={revenue.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={Store}
            label="Active Merchants"
            value={formatNumber(activeMerchants.value)}
            delta={activeMerchants.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={Building2}
            label="Active Franchises"
            value={formatNumber(activeFranchises.value)}
            delta={activeFranchises.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={ArrowLeftRight}
            label="Transactions"
            value={formatNumber(transactions.value)}
            delta={transactions.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={CheckCircle2}
            label="Success Rate"
            value={`${successRate.value}%`}
            delta={successRate.delta}
            tone="success"
          />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Revenue Overview" subtitle="This Month" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueSeries} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16D5D8" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#16D5D8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#E7EBF3" />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
              />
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
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#11B8C4"
                strokeWidth={2.5}
                fill="url(#revenueFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Transaction Overview">
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={transactionStatus}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={90}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {transactionStatus.map((entry) => (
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
              <span className="text-base leading-none font-semibold tracking-tight whitespace-nowrap text-text-primary">
                {formatNumber(totalTransactionCount)}
              </span>
              <span className="text-xs text-text-muted">Total</span>
            </div>
          </div>

          <div className="space-y-2 mt-2">
            {transactionStatus.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-text-secondary">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: TONE_HEX[entry.tone] }}
                  />
                  {entry.name}
                </span>
                <span className="text-text-primary font-medium">
                  {formatNumber(entry.value)}{' '}
                  <span className="text-text-muted font-normal">
                    ({((entry.value / totalTransactionCount) * 100).toFixed(2)}%)
                  </span>
                </span>
              </div>
            ))}
          </div>
        </ChartCard>
      </motion.div>

      {/* Table + side widgets */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <ChartCard
          title="Recent Transactions"
          action={<Button variant="ghost" size="sm">View all</Button>}
          className="lg:col-span-2"
        >
          <TransactionTable columns={transactionColumns} data={recentTransactions} />
        </ChartCard>

        <div className="space-y-5">
          <ChartCard title="System Health">
            <div className="space-y-3">
              {systemHealth.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">{item.name}</span>
                  <span className="flex items-center gap-1.5 text-success font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="Quick Actions">
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS[ROLES.SUPER_ADMIN].map((action) => (
                <QuickActionCard
                  key={action.label}
                  icon={action.icon}
                  label={action.label}
                  onClick={() => {}}
                />
              ))}
            </div>
          </ChartCard>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SuperAdminDashboard
