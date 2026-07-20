import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const VARIANTS = {
  primary: 'bg-primary text-sidebar hover:opacity-90 focus-visible:ring-primary/30',
  secondary: 'bg-sidebar text-white hover:opacity-90 focus-visible:ring-sidebar/30',
  outline: 'bg-white text-text-primary border border-border hover:bg-light-bg',
  ghost: 'bg-transparent text-text-primary hover:bg-light-bg',
  danger: 'bg-danger text-white hover:opacity-90 focus-visible:ring-danger/30',
}

const SIZES = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-sm gap-2',
}

/**
 * <Button variant="primary" size="md" icon={Plus} loading={false}>Add Merchant</Button>
 */
function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <Tag
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-medium',
        'transition-[background-color,opacity,transform] duration-150 cursor-pointer select-none active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-4',
        'disabled:opacity-60 disabled:cursor-not-allowed',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      disabled={Tag === 'button' ? isDisabled : undefined}
      aria-disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        Icon && iconPosition === 'left' && <Icon size={16} />
      )}
      {children}
      {!loading && Icon && iconPosition === 'right' && <Icon size={16} />}
    </Tag>
  )
}

export default Button
