/**
 * Tiny classnames helper — merges conditional class strings
 * without pulling in a dependency. Used by every reusable component.
 *
 * cn('px-4', isActive && 'bg-primary', className)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
