import { motion } from 'framer-motion'
import { Wallet, IndianRupee, ArrowLeftRight, Landmark, Clock } from 'lucide-react'

import { StatCard, ChartCard, TransactionTable, QuickActionCard, Button, Badge } from '@/components/common'
import { formatCurrency, formatNumber } from '@/utils/format'
import { fadeInUp, staggerContainer } from '@/utils/motion'
import { merchantStats, merchantRecentTransactions, settlementStatus } from '@/data/merchantData'
import { QUICK_ACTIONS } from '@/data/quickActions'
import { ROLES } from '@/data/roles'

const transactionColumns = [
  { key: 'id', header: 'ID' },
  { key: 'type', header: 'Type' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'time', header: 'Time' },
]

function MerchantDashboard() {
  const { walletBalance, todaysCollection, todaysTransactions } = merchantStats
  const { lastSettlement, nextSettlement, recent } = settlementStatus

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fadeInUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">Merchant Dashboard</h1>
          <p className="text-text-secondary text-sm mt-1">
            Your wallet, today's collections and quick services.
          </p>
        </div>
        <Button variant="primary" size="md">Add Money</Button>
      </motion.div>

      {/* Stat cards */}
      <motion.div variants={staggerContainer} className="grid grid-cols-1 xs:grid-cols-3 gap-5">
        <motion.div variants={fadeInUp}>
          <StatCard icon={Wallet} label="Wallet Balance" value={formatCurrency(walletBalance.value)} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={IndianRupee}
            label="Today's Collection"
            value={formatCurrency(todaysCollection.value)}
            delta={todaysCollection.delta}
            tone="success"
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={ArrowLeftRight}
            label="Today's Transactions"
            value={formatNumber(todaysTransactions.value)}
            delta={todaysTransactions.delta}
          />
        </motion.div>
      </motion.div>

      {/* Quick Services */}
      <motion.div variants={fadeInUp}>
        <ChartCard title="Quick Services">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-3">
            {QUICK_ACTIONS[ROLES.MERCHANT].map((service) => (
              <QuickActionCard
                key={service.label}
                icon={service.icon}
                label={service.label}
                onClick={() => {}}
              />
            ))}
          </div>
        </ChartCard>
      </motion.div>

      {/* Table + Settlement Status */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <ChartCard
          title="Recent Transactions"
          action={<Button variant="ghost" size="sm">View all</Button>}
          className="lg:col-span-2"
        >
          <TransactionTable columns={transactionColumns} data={merchantRecentTransactions} />
        </ChartCard>

        <ChartCard title="Settlement Status">
          <div className="space-y-4">
            <div className="rounded-xl bg-light-bg p-4 flex items-start justify-between">
              <div>
                <p className="text-xs text-text-muted flex items-center gap-1.5">
                  <Landmark size={13} /> Last Settlement
                </p>
                <p className="text-sm font-semibold text-text-primary mt-1">
                  {formatCurrency(lastSettlement.amount)}
                </p>
                <p className="text-xs text-text-muted mt-0.5">{lastSettlement.date}</p>
              </div>
              <Badge tone="success">{lastSettlement.status}</Badge>
            </div>

            <div className="rounded-xl bg-light-bg p-4 flex items-start justify-between">
              <div>
                <p className="text-xs text-text-muted flex items-center gap-1.5">
                  <Clock size={13} /> Next Settlement
                </p>
                <p className="text-sm font-semibold text-text-primary mt-1">
                  {formatCurrency(nextSettlement.amount)}
                </p>
                <p className="text-xs text-text-muted mt-0.5">{nextSettlement.date}</p>
              </div>
              <Badge tone="warning">{nextSettlement.status}</Badge>
            </div>

            <div className="pt-1">
              <p className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2.5">
                Recent Settlements
              </p>
              <ul className="space-y-2.5">
                {recent.map((s) => (
                  <li key={s.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="text-text-primary">{s.id}</p>
                      <p className="text-xs text-text-muted">{s.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-text-primary font-medium">{formatCurrency(s.amount)}</p>
                      <Badge tone="success" className="mt-0.5">{s.status}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ChartCard>
      </motion.div>
    </motion.div>
  )
}

export default MerchantDashboard
