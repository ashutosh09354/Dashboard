import Badge, { STATUS_TONE_MAP } from './Badge'
import { cn } from '@/utils/cn'

/**
 * Generic, reusable data table — used for Recent Transactions, Recent
 * Merchants, Top Franchises, KYC queues, etc. across all three dashboards.
 *
 * <TransactionTable
 *   columns={[
 *     { key: 'id', header: 'ID' },
 *     { key: 'type', header: 'Type' },
 *     { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
 *     { key: 'status', header: 'Status', type: 'status' },
 *     { key: 'time', header: 'Time' },
 *   ]}
 *   data={rows}
 *   keyField="id"
 *   emptyMessage="No transactions yet."
 * />
 *
 * Column `type: 'status'` auto-renders the value as a <Badge> using
 * STATUS_TONE_MAP — pass `render` for anything more custom.
 */
function TransactionTable({ columns, data = [], keyField = 'id', emptyMessage = 'Nothing to show yet.' }) {
  if (!data.length) {
    return (
      <div className="py-12 text-center text-sm text-text-muted">{emptyMessage}</div>
    )
  }

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left font-medium text-text-muted text-xs uppercase tracking-wide py-2.5 px-3 first:pl-0 last:pr-0 whitespace-nowrap"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row[keyField]}
              className="border-b border-border last:border-0 hover:bg-light-bg/60 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn('py-3 px-3 first:pl-0 last:pr-0 whitespace-nowrap text-text-primary')}
                >
                  {col.type === 'status' ? (
                    <Badge tone={STATUS_TONE_MAP[String(row[col.key]).toLowerCase()] ?? 'neutral'}>
                      {row[col.key]}
                    </Badge>
                  ) : col.render ? (
                    col.render(row)
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TransactionTable
