import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const SIZES = { sm: 16, md: 24, lg: 36 }

/**
 * <LoadingSpinner size="md" label="Loading transactions…" />
 * Pass `fullPage` to center it in a min-h-screen wrapper (route-level loading).
 */
function LoadingSpinner({ size = 'md', label, fullPage = false, className }) {
  const spinner = (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <Loader2 size={SIZES[size]} className="animate-spin text-primary" />
      {label && <p className="text-sm text-text-secondary">{label}</p>}
    </div>
  )

  if (fullPage) {
    return <div className="min-h-screen flex items-center justify-center bg-light-bg">{spinner}</div>
  }

  return spinner
}

export default LoadingSpinner
