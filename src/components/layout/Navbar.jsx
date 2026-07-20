// import { useState, useRef, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { AnimatePresence, motion } from 'framer-motion'
// import { Search, Bell, Settings, ChevronDown, LogOut, User, Menu } from 'lucide-react'
// import { useAuth } from '@/context/AuthContext'
// import { ROLE_LABEL } from '@/data/navigation'

// function initials(name = '') {
//   return name
//     .split(' ')
//     .map((p) => p[0])
//     .slice(0, 2)
//     .join('')
//     .toUpperCase()
// }

// /**
//  * Navbar
//  * Top bar shared by every dashboard: mobile menu toggle, search,
//  * notifications, settings shortcut, and the profile menu (role label +
//  * logout). Purely presentational aside from reading the current user
//  * from AuthContext. `onMenuClick` opens the mobile Sidebar drawer.
//  */
// function Navbar({ onMenuClick }) {
//   const { user, role, logout } = useAuth()
//   const [menuOpen, setMenuOpen] = useState(false)
//   const menuRef = useRef(null)

//   useEffect(() => {
//     function onClickOutside(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
//     }
//     document.addEventListener('mousedown', onClickOutside)
//     return () => document.removeEventListener('mousedown', onClickOutside)
//   }, [])

//   return (
//     <header className="h-[72px] flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 bg-white border-b border-border sticky top-0 z-30">
//       <div className="flex items-center gap-3 flex-1 min-w-0">
//         <button
//           onClick={onMenuClick}
//           className="lg:hidden w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
//           aria-label="Open menu"
//         >
//           <Menu size={20} />
//         </button>

//         <div className="relative flex-1 max-w-md hidden sm:block">
//           <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
//           <input
//             type="search"
//             placeholder="Search merchants, transactions…"
//             className="w-full h-10 pl-10 pr-4 rounded-xl bg-light-bg border border-transparent text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-colors"
//           />
//         </div>
//       </div>

//       <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
//         <button
//           className="sm:hidden w-10 h-10 rounded-xl flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
//           aria-label="Search"
//         >
//           <Search size={19} />
//         </button>

//         <button
//           className="relative w-10 h-10 rounded-xl flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
//           aria-label="Notifications"
//         >
//           <Bell size={19} />
//           <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-danger" />
//         </button>

//         <Link
//           to="#"
//           className="hidden sm:flex w-10 h-10 rounded-xl items-center justify-center text-text-secondary hover:bg-light-bg"
//           aria-label="Settings"
//         >
//           <Settings size={19} />
//         </Link>

//         <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

//         <div className="relative" ref={menuRef}>
//           <button
//             onClick={() => setMenuOpen((v) => !v)}
//             className="flex items-center gap-2.5 pl-1 sm:pl-1.5 pr-1 sm:pr-2.5 py-1.5 rounded-xl hover:bg-light-bg cursor-pointer"
//           >
//             <span className="w-9 h-9 rounded-full bg-primary/15 text-primary-dark font-semibold text-xs flex items-center justify-center shrink-0">
//               {initials(user?.name)}
//             </span>
//             <span className="hidden md:block text-left leading-tight">
//               <span className="block text-sm font-medium text-text-primary">{user?.name}</span>
//               <span className="block text-xs text-text-muted">{ROLE_LABEL[role]}</span>
//             </span>
//             <ChevronDown size={16} className="text-text-muted hidden md:block" />
//           </button>

//           <AnimatePresence>
//             {menuOpen && (
//               <motion.div
//                 initial={{ opacity: 0, y: -6 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -6 }}
//                 transition={{ duration: 0.15 }}
//                 className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-border shadow-lg overflow-hidden"
//               >
//                 <div className="px-4 py-3 border-b border-border">
//                   <p className="text-sm font-medium text-text-primary truncate">{user?.email}</p>
//                   <p className="text-xs text-text-muted mt-0.5">{ROLE_LABEL[role]}</p>
//                 </div>
//                 <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-secondary hover:bg-light-bg cursor-pointer">
//                   <User size={16} />
//                   Profile settings
//                 </button>
//                 <button
//                   onClick={logout}
//                   className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-danger hover:bg-danger-bg cursor-pointer"
//                 >
//                   <LogOut size={16} />
//                   Logout
//                 </button>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </header>
//   )
// }

// export default Navbar






import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Bell, Settings, ChevronDown, LogOut, User, Menu } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { ROLE_LABEL } from '@/data/navigation'

function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

/**
 * Navbar
 * Top bar shared by every dashboard: mobile menu toggle, search,
 * notifications, settings shortcut, and the profile menu (role label +
 * logout). Purely presentational aside from reading the current user
 * from AuthContext. `onMenuClick` opens the mobile Sidebar drawer.
 */
function Navbar({ onMenuClick }) {
  const { user, role, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function onClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <header className="h-[54px] flex items-center justify-between gap-2.5 px-3 sm:px-5 lg:px-6 bg-white border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={15} />
        </button>

        <div className="relative flex-1 max-w-sm hidden sm:block">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            placeholder="Search merchants, transactions…"
            className="w-full h-8 pl-8 pr-3 rounded-lg bg-light-bg border border-transparent text-xs text-text-primary placeholder:text-text-muted outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
          className="sm:hidden w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
          aria-label="Search"
        >
          <Search size={14} />
        </button>

        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-light-bg cursor-pointer"
          aria-label="Notifications"
        >
          <Bell size={14} />
          <span className="absolute top-1.5 right-2 w-1 h-1 rounded-full bg-danger" />
        </button>

        <Link
          to="#"
          className="hidden sm:flex w-8 h-8 rounded-lg items-center justify-center text-text-secondary hover:bg-light-bg"
          aria-label="Settings"
        >
          <Settings size={14} />
        </Link>

        <div className="w-px h-5 bg-border mx-0.5 hidden sm:block" />

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 pl-0.5 sm:pl-1 pr-0.5 sm:pr-2 py-1 rounded-lg hover:bg-light-bg cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-primary/15 text-primary-dark font-semibold text-[10px] flex items-center justify-center shrink-0">
              {initials(user?.name)}
            </span>
            <span className="hidden md:block text-left leading-tight">
              <span className="block text-xs font-medium text-text-primary">{user?.name}</span>
              <span className="block text-[11px] text-text-muted">{ROLE_LABEL[role]}</span>
            </span>
            <ChevronDown size={12} className="text-text-muted hidden md:block" />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl border border-border shadow-lg overflow-hidden"
              >
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-xs font-medium text-text-primary truncate">{user?.email}</p>
                  <p className="text-[11px] text-text-muted mt-0.5">{ROLE_LABEL[role]}</p>
                </div>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:bg-light-bg cursor-pointer">
                  <User size={12} />
                  Profile settings
                </button>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-danger hover:bg-danger-bg cursor-pointer"
                >
                  <LogOut size={12} />
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}

export default Navbar