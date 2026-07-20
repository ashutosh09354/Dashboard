import { cn } from '@/utils/cn'

/**
 * <ChartCard title="Revenue Overview" action={<select>...</select>}>
 *   <ResponsiveContainer>...</ResponsiveContainer>
 * </ChartCard>
 *
 * Pure layout wrapper — every dashboard chart (line, bar, donut) sits
 * inside one of these so spacing/border/radius stay identical everywhere.
 */
function ChartCard({ title, subtitle, action, children, className, bodyClassName }) {
  return (
    <div className={cn('bg-white rounded-2xl border border-border p-5 flex flex-col gap-4', className)}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4">
          <div>
            {title && <h3 className="text-sm font-semibold text-text-primary">{title}</h3>}
            {subtitle && <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn('flex-1', bodyClassName)}>{children}</div>
    </div>
  )
}

export default ChartCard
