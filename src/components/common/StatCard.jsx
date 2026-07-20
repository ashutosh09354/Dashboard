import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * <StatCard
 *   icon={Wallet}
 *   label="Total Revenue"
 *   value="₹2,45,78,900"
 *   delta={12.5}
 *   deltaLabel="from last month"
 * />
 *
 * `value` is a pre-formatted string (use utils/format.js) so this
 * component stays presentational and reusable for currency, counts,
 * or percentages alike. `delta` is a signed number (%) — omit it
 * for stats that don't have a trend (e.g. "Pending KYC").
 */
function StatCard({ icon: Icon, label, value, delta, deltaLabel = 'from last month', tone = 'primary' }) {
  const isPositive = typeof delta === 'number' && delta >= 0
  const hasDelta = typeof delta === 'number'

  return (
    <div className="bg-white rounded-2xl border border-border p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <span className="text-sm text-text-secondary">{label}</span>
        {Icon && (
          <span
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
              tone === 'primary' && 'bg-primary/10 text-primary-dark',
              tone === 'success' && 'bg-success-bg text-success',
              tone === 'warning' && 'bg-warning-bg text-warning',
              tone === 'danger' && 'bg-danger-bg text-danger',
            )}
          >
            <Icon size={18} />
          </span>
        )}
      </div>

      <span className="text-2xl font-semibold text-text-primary tracking-tight">{value}</span>

      {hasDelta && (
        <div className="flex items-center gap-1 text-xs">
          <span
            className={cn(
              'inline-flex items-center gap-0.5 font-medium',
              isPositive ? 'text-success' : 'text-danger',
            )}
          >
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {isPositive ? '+' : ''}
            {delta}%
          </span>
          <span className="text-text-muted">{deltaLabel}</span>
        </div>
      )}
    </div>
  )
}

export default StatCard
