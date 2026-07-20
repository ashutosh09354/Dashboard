// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
// } from 'recharts'
// import { motion } from 'framer-motion'
// import { Wallet, Percent, Store, TrendingUp, CircleDot } from 'lucide-react'

// import { StatCard, ChartCard, TransactionTable, QuickActionCard, Button } from '@/components/common'
// import { formatCurrency, formatNumber } from '@/utils/format'
// import { fadeInUp, staggerContainer } from '@/utils/motion'
// import {
//   franchiseStats,
//   merchantGrowthSeries,
//   franchiseRecentTransactions,
//   franchiseRecentActivity,
// } from '@/data/franchiseData'
// import { QUICK_ACTIONS } from '@/data/quickActions'
// import { ROLES } from '@/data/roles'

// const transactionColumns = [
//   { key: 'id', header: 'ID' },
//   { key: 'type', header: 'Type' },
//   { key: 'merchant', header: 'Merchant' },
//   { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
//   { key: 'status', header: 'Status', type: 'status' },
//   { key: 'time', header: 'Time' },
// ]

// function FranchiseDashboard() {
//   const { walletBalance, commissionEarned, merchantCount, monthlyIncome } = franchiseStats

//   return (
//     <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-6">
//       <motion.div variants={fadeInUp} className="flex items-start justify-between gap-4 flex-wrap">
//         <div>
//           <h1 className="text-xl font-semibold text-text-primary">Franchise Dashboard</h1>
//           <p className="text-text-secondary text-sm mt-1">
//             Your merchant network, wallet and commission at a glance.
//           </p>
//         </div>
//         <Button variant="primary" size="md">Add Money</Button>
//       </motion.div>

//       {/* Stat cards */}
//       <motion.div variants={staggerContainer} className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5">
//         <motion.div variants={fadeInUp}>
//           <StatCard icon={Wallet} label="Wallet Balance" value={formatCurrency(walletBalance.value)} />
//         </motion.div>
//         <motion.div variants={fadeInUp}>
//           <StatCard
//             icon={Percent}
//             label="Commission Earned"
//             value={formatCurrency(commissionEarned.value)}
//             delta={commissionEarned.delta}
//           />
//         </motion.div>
//         <motion.div variants={fadeInUp}>
//           <StatCard
//             icon={Store}
//             label="Merchant Count"
//             value={formatNumber(merchantCount.value)}
//             delta={merchantCount.delta}
//           />
//         </motion.div>
//         <motion.div variants={fadeInUp}>
//           <StatCard
//             icon={TrendingUp}
//             label="Monthly Income"
//             value={formatCurrency(monthlyIncome.value)}
//             delta={monthlyIncome.delta}
//             tone="success"
//           />
//         </motion.div>
//       </motion.div>

//       {/* Chart + Quick Actions */}
//       <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         <ChartCard title="Merchant Growth" subtitle="Last 6 months" className="lg:col-span-2">
//           <ResponsiveContainer width="100%" height={260}>
//             <BarChart data={merchantGrowthSeries} margin={{ left: -16, right: 8, top: 8 }}>
//               <CartesianGrid vertical={false} stroke="#E7EBF3" />
//               <XAxis
//                 dataKey="month"
//                 axisLine={false}
//                 tickLine={false}
//                 tick={{ fill: '#94A3B8', fontSize: 12 }}
//               />
//               <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} width={40} />
//               <Tooltip
//                 formatter={(value) => [formatNumber(value), 'Merchants']}
//                 contentStyle={{ borderRadius: 12, border: '1px solid #E7EBF3', fontSize: 13 }}
//                 cursor={{ fill: '#F6F8FC' }}
//               />
//               <Bar dataKey="merchants" fill="#16D5D8" radius={[8, 8, 0, 0]} maxBarSize={40} />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         <ChartCard title="Quick Actions">
//           <div className="grid grid-cols-2 gap-3">
//             {QUICK_ACTIONS[ROLES.FRANCHISE].map((action) => (
//               <QuickActionCard
//                 key={action.label}
//                 icon={action.icon}
//                 label={action.label}
//                 onClick={() => {}}
//               />
//             ))}
//           </div>
//         </ChartCard>
//       </motion.div>

//       {/* Table + Activity */}
//       <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
//         <ChartCard
//           title="Recent Transactions"
//           action={<Button variant="ghost" size="sm">View all</Button>}
//           className="lg:col-span-2"
//         >
//           <TransactionTable columns={transactionColumns} data={franchiseRecentTransactions} />
//         </ChartCard>

//         <ChartCard title="Recent Activity">
//           <ul className="space-y-4">
//             {franchiseRecentActivity.map((item) => (
//               <li key={item.id} className="flex items-start gap-3">
//                 <CircleDot size={14} className="text-primary-dark mt-0.5 shrink-0" />
//                 <div>
//                   <p className="text-sm text-text-primary leading-snug">{item.text}</p>
//                   <p className="text-xs text-text-muted mt-0.5">{item.time}</p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </ChartCard>
//       </motion.div>
//     </motion.div>
//   )
// }

// export default FranchiseDashboard








import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { motion } from 'framer-motion'
import { Wallet, Percent, Store, TrendingUp, CircleDot } from 'lucide-react'

import { StatCard, ChartCard, TransactionTable, QuickActionCard, Button } from '@/components/common'
import { formatCurrency, formatNumber } from '@/utils/format'
import { fadeInUp, staggerContainer } from '@/utils/motion'
import {
  franchiseStats,
  merchantGrowthSeries,
  franchiseRecentTransactions,
  franchiseRecentActivity,
} from '@/data/franchiseData'
import { QUICK_ACTIONS } from '@/data/quickActions'
import { ROLES } from '@/data/roles'

const transactionColumns = [
  { key: 'id', header: 'ID' },
  { key: 'type', header: 'Type' },
  { key: 'merchant', header: 'Merchant' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'time', header: 'Time' },
]

function FranchiseDashboard() {
  const { walletBalance, commissionEarned, merchantCount, monthlyIncome } = franchiseStats

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-4">
      <motion.div variants={fadeInUp} className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-lg font-semibold text-text-primary">Franchise Dashboard</h1>
          <p className="text-text-secondary text-xs mt-0.5">
            Your merchant network, wallet and commission at a glance.
          </p>
        </div>
        <Button variant="primary" size="sm">Add Money</Button>
      </motion.div>

      {/* Stat cards */}
      <motion.div variants={staggerContainer} className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={fadeInUp}>
          <StatCard icon={Wallet} label="Wallet Balance" value={formatCurrency(walletBalance.value)} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={Percent}
            label="Commission Earned"
            value={formatCurrency(commissionEarned.value)}
            delta={commissionEarned.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={Store}
            label="Merchant Count"
            value={formatNumber(merchantCount.value)}
            delta={merchantCount.delta}
          />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <StatCard
            icon={TrendingUp}
            label="Monthly Income"
            value={formatCurrency(monthlyIncome.value)}
            delta={monthlyIncome.delta}
            tone="success"
          />
        </motion.div>
      </motion.div>

      {/* Chart + Quick Actions */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard title="Merchant Growth" subtitle="Last 6 months" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={merchantGrowthSeries} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} stroke="#E7EBF3" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 10 }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10 }} width={32} />
              <Tooltip
                formatter={(value) => [formatNumber(value), 'Merchants']}
                contentStyle={{ borderRadius: 9, border: '1px solid #E7EBF3', fontSize: 10 }}
                cursor={{ fill: '#F6F8FC' }}
              />
              <Bar dataKey="merchants" fill="#16D5D8" radius={[6, 6, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Quick Actions">
          <div className="grid grid-cols-2 gap-2">
            {QUICK_ACTIONS[ROLES.FRANCHISE].map((action) => (
              <QuickActionCard
                key={action.label}
                icon={action.icon}
                label={action.label}
                onClick={() => {}}
              />
            ))}
          </div>
        </ChartCard>
      </motion.div>

      {/* Table + Activity */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <ChartCard
          title="Recent Transactions"
          action={<Button variant="ghost" size="sm">View all</Button>}
          className="lg:col-span-2"
        >
          <TransactionTable columns={transactionColumns} data={franchiseRecentTransactions} />
        </ChartCard>

        <ChartCard title="Recent Activity">
          <ul className="space-y-3">
            {franchiseRecentActivity.map((item) => (
              <li key={item.id} className="flex items-start gap-2">
                <CircleDot size={11} className="text-primary-dark mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-text-primary leading-snug">{item.text}</p>
                  <p className="text-[11px] text-text-muted mt-0.5">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </ChartCard>
      </motion.div>
    </motion.div>
  )
}

export default FranchiseDashboard