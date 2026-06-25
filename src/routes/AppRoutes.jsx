import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute, LoadingSpinner } from '@/components/common'
import {
  MainLayout,
  BuyerLayout,
  SellerLayout,
  AdminLayout,
} from '@/layouts'
import { ROUTES, USER_ROLES } from '@/routes/routeConstants'

const HomePage = lazy(() => import('@/pages/HomePage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage'))
const PropertiesPage = lazy(() => import('@/features/property/PropertiesPage'))

const BuyerDashboard = lazy(() => import('@/features/buyer/BuyerDashboard'))
const BuyerSavedPage = lazy(() => import('@/features/buyer/BuyerSavedPage'))
const BuyerInquiriesPage = lazy(() => import('@/features/buyer/BuyerInquiriesPage'))

const SellerDashboard = lazy(() => import('@/features/seller/SellerDashboard'))
const SellerListingsPage = lazy(() => import('@/features/seller/SellerListingsPage'))
const CreateListingPage = lazy(() => import('@/features/seller/CreateListingPage'))

const AdminDashboard = lazy(() => import('@/features/admin/AdminDashboard'))
const AdminUsersPage = lazy(() => import('@/features/admin/AdminUsersPage'))
const AdminPropertiesPage = lazy(() => import('@/features/admin/AdminPropertiesPage'))
const AdminReportsPage = lazy(() => import('@/features/admin/AdminReportsPage'))

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  )
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.PROPERTIES} element={<PropertiesPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        </Route>

        <Route
          path={ROUTES.BUYER.ROOT}
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.BUYER]}>
              <BuyerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTES.BUYER.DASHBOARD} replace />} />
          <Route path="dashboard" element={<BuyerDashboard />} />
          <Route path="saved" element={<BuyerSavedPage />} />
          <Route path="inquiries" element={<BuyerInquiriesPage />} />
        </Route>

        <Route
          path={ROUTES.SELLER.ROOT}
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.SELLER]}>
              <SellerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTES.SELLER.DASHBOARD} replace />} />
          <Route path="dashboard" element={<SellerDashboard />} />
          <Route path="listings" element={<SellerListingsPage />} />
          <Route path="listings/create" element={<CreateListingPage />} />
        </Route>

        <Route
          path={ROUTES.ADMIN.ROOT}
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTES.ADMIN.DASHBOARD} replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="properties" element={<AdminPropertiesPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
        </Route>

        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
