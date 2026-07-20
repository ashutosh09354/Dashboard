import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import ProtectedRoute from '@/routes/ProtectedRoute'
import DashboardLayout from '@/layouts/DashboardLayout'
import { LoadingSpinner } from '@/components/common'
import { ROLES } from '@/data/roles'

/**
 * Route-level code splitting.
 * Each page — and anything only it imports (Recharts + d3 for the two
 * chart-heavy dashboards, react-hook-form/zod for Login, etc.) — becomes
 * its own chunk, fetched only when that route is visited instead of
 * bloating the initial bundle everyone downloads on first paint.
 */
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const SuperAdminDashboard = lazy(() => import('@/pages/super-admin/SuperAdminDashboard'))
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'))
const FranchiseDashboard = lazy(() => import('@/pages/franchise/FranchiseDashboard'))
const MerchantDashboard = lazy(() => import('@/pages/merchant/MerchantDashboard'))
const NotFoundPage = lazy(() => import('@/pages/misc/NotFoundPage'))
const ComponentPreviewPage = lazy(() => import('@/pages/misc/ComponentPreviewPage'))

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner fullPage label="Loading…" />}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Super Admin */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/super-admin" element={<SuperAdminDashboard />} />
          </Route>
        </Route>

        {/* Admin */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Route>

        {/* Franchise */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.FRANCHISE]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/franchise" element={<FranchiseDashboard />} />
          </Route>
        </Route>

        {/* Merchant */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.MERCHANT]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/merchant" element={<MerchantDashboard />} />
          </Route>
        </Route>

        {/* Dev-only — component library sanity check, any authenticated role */}
        <Route element={<ProtectedRoute allowedRoles={Object.values(ROLES)} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/component-preview" element={<ComponentPreviewPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
