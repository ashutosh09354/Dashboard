import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { ROLE_HOME_ROUTE } from '@/data/roles'

/**
 * ProtectedRoute
 * - Not logged in            → redirect to /login (remembers where they were going)
 * - Logged in, wrong role    → redirect to their own dashboard
 * - Logged in, right role    → render the nested route
 *
 * @param {{ allowedRoles?: string[] }} props
 */
function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, isInitializing, role } = useAuth()
  const location = useLocation()

  if (isInitializing) {
    // Session restore from localStorage happens once, synchronously fast —
    // this just avoids a flash-redirect to /login on page refresh.
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={ROLE_HOME_ROUTE[role] ?? '/login'} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
