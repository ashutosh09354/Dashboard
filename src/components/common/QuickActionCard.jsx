import { cn } from '@/utils/cn'

/**
 * <QuickActionCard icon={QrCode} label="QR Payment" onClick={...} />
 * Used for the "Quick Actions" grid (Super Admin/Franchise) and the
 * "Quick Service Access" grid (Merchant) — same shape, different data.
 */
function QuickActionCard({ icon: Icon, label, onClick, href, as }) {
  const Tag = as ?? (href ? 'a' : 'button')

  return (
    <Tag
      href={href}
      onClick={onClick}
      type={Tag === 'button' ? 'button' : undefined}
      className={cn(
        'flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-white',
        'py-5 px-3 text-center cursor-pointer transition-all',
        'hover:border-primary/40 hover:shadow-[0_4px_16px_-4px_rgba(22,213,216,0.25)] hover:-translate-y-0.5',
      )}
    >
      <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary-dark flex items-center justify-center">
        <Icon size={20} />
      </span>
      <span className="text-xs font-medium text-text-primary leading-tight">{label}</span>
    </Tag>
  )
}

export default QuickActionCard
