/**
 * Shared Framer Motion variants — keeps entrance animations identical
 * across every dashboard instead of hand-rolling transitions per page.
 * Respects the user's OS "reduce motion" setting automatically because
 * <MotionConfig reducedMotion="user"> wraps the app in App.jsx.
 */

export const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.02 },
  },
}
