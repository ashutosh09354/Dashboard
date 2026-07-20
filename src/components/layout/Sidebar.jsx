import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { NAVIGATION } from '@/data/navigation'
import { cn } from '@/utils/cn'

/**
 * Shared nav markup for both the static desktop rail and the mobile
 * drawer, so the two never drift out of sync.
 */
function SidebarNav({ items, hasPermission, onNavigate }) {
  return (
    <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3 space-y-1">
      {items.map((item) => {
        const allowed = !item.permission || hasPermission(item.permission)
        if (!allowed) return null

        const Icon = item.icon

        if (!item.path) {
          return (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-white/35 cursor-not-allowed"
              title="Coming soon"
            >
              <span className="flex items-center gap-3">
                <Icon size={18} />
                {item.label}
              </span>
              <Lock size={13} />
            </div>
          )
        }

        return (
          <NavLink
            key={item.label}
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-sidebar'
                  : 'text-white/70 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <Icon size={18} />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

function SidebarHeader() {
  return (
    <div className="h-[72px] flex items-center gap-2.5 px-6 shrink-0 border-b border-white/10">
      <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-sidebar text-sm">
        A
      </div>
      <div className="leading-tight">
        <p className="text-sm font-semibold tracking-tight">ABHEEPAY</p>
        <p className="text-[10px] tracking-[0.15em] text-primary/80 uppercase">Fast Secure Payment</p>
      </div>
    </div>
  )
}

/**
 * Sidebar
 * Role-aware primary navigation. Reads the logged-in user's role to pick
 * the right menu (data/navigation.js) and their permissions to hide items
 * they can't use. Renders as a fixed 280px rail on desktop (lg+) and as
 * an animated slide-in drawer on mobile, controlled by `mobileOpen`/`onClose`
 * (state lives in DashboardLayout, toggled by Navbar's menu button).
 */
function Sidebar({ mobileOpen = false, onClose }) {
  const { role, hasPermission } = useAuth()
  const items = NAVIGATION[role] ?? []

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden lg:flex flex-col w-[280px] shrink-0 h-screen sticky top-0 bg-sidebar text-white">
        <SidebarHeader />
        <SidebarNav items={items} hasPermission={hasPermission} />
        <div className="p-4 border-t border-white/10 text-[11px] text-white/35">
          © {new Date().getFullYear()} ABHEEPAY. All rights reserved.
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-sidebar/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 w-[280px] max-w-[80vw] bg-sidebar text-white z-50 flex flex-col lg:hidden"
            >
              <div className="relative">
                <SidebarHeader />
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="absolute top-1/2 -translate-y-1/2 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <SidebarNav items={items} hasPermission={hasPermission} onNavigate={onClose} />
              {/* <div className="p-4 border-t border-white/10 text-[11px] text-white/35">
                © {new Date().getFullYear()} ABHEEPAY. All rights reserved.
              </div> */}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
