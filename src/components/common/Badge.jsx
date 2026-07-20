import { cn } from '@/utils/cn'

const TONES = {
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  danger: 'bg-danger-bg text-danger',
  info: 'bg-info-bg text-info',
  neutral: 'bg-light-bg text-text-secondary',
}

/**
 * <Badge tone="success">Active</Badge>
 * Also exports STATUS_TONE_MAP so tables can go straight from a
 * backend status string ("success" | "failed" | "pending" | ...) to a tone.
 */
export const STATUS_TONE_MAP = {
  success: 'success',
  active: 'success',
  approved: 'success',
  completed: 'success',
  operational: 'success',
  pending: 'warning',
  'pending kyc': 'warning',
  processing: 'warning',
  failed: 'danger',
  rejected: 'danger',
  inactive: 'neutral',
}

function Badge({ tone = 'neutral', children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium capitalize',
        TONES[tone] ?? TONES.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}

export default Badge
