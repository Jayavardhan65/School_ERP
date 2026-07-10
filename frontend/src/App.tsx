import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { Login } from './pages/Login'
import { DashboardLayout } from './components/DashboardLayout'
import { SettingsPage } from './pages/dashboards/SettingsPage'

// Import Portal Views
import { ParentForm, ParentDocuments, ParentPayment } from './pages/dashboards/ParentPortal'
import { AOTemplates, AOApplications, AONotifications } from './pages/dashboards/AOPortal'
import { OSDocuments, OSAllocator } from './pages/dashboards/OSPortal'
import { InchargeInbox, InchargeStatus } from './pages/dashboards/InchargePortal'
import { AccountsPayments, AccountsVerify } from './pages/dashboards/AccountsPortal'
import { VPQueue, VPAnalytics } from './pages/dashboards/VPPortal'
import { PrincipalApprovals, PrincipalSignatures, PrincipalAnalytics } from './pages/dashboards/PrincipalPortal'

// Route Protection Wrapper
interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: string[]
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to parent portal form by default or their respective portal
    switch (user.role) {
      case 'Parent':
        return <Navigate to="/parent/form" replace />
      case 'Admission Officer':
        return <Navigate to="/ao/templates" replace />
      case 'Operating Staff':
        return <Navigate to="/os/documents" replace />
      case 'Admission Incharge':
        return <Navigate to="/incharge/inbox" replace />
      case 'Accounts':
        return <Navigate to="/accounts/payments" replace />
      case 'Vice Principal':
        return <Navigate to="/vp/queue" replace />
      case 'Principal':
        return <Navigate to="/principal/approvals" replace />
      default:
        return <Navigate to="/login" replace />
    }
  }

  return <DashboardLayout>{children}</DashboardLayout>
}

// Login Guard - Prevents visiting Login if already authenticated
const LoginRouteGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore()

  if (isAuthenticated && user) {
    switch (user.role) {
      case 'Parent':
        return <Navigate to="/parent/form" replace />
      case 'Admission Officer':
        return <Navigate to="/ao/templates" replace />
      case 'Operating Staff':
        return <Navigate to="/os/documents" replace />
      case 'Admission Incharge':
        return <Navigate to="/incharge/inbox" replace />
      case 'Accounts':
        return <Navigate to="/accounts/payments" replace />
      case 'Vice Principal':
        return <Navigate to="/vp/queue" replace />
      case 'Principal':
        return <Navigate to="/principal/approvals" replace />
    }
  }

  return <>{children}</>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Login Route */}
        <Route
          path="/login"
          element={
            <LoginRouteGuard>
              <Login />
            </LoginRouteGuard>
          }
        />

        {/* Parent Portal Routes */}
        <Route
          path="/parent/form"
          element={
            <ProtectedRoute allowedRoles={['Parent']}>
              <ParentForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parent/documents"
          element={
            <ProtectedRoute allowedRoles={['Parent']}>
              <ParentDocuments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parent/payment"
          element={
            <ProtectedRoute allowedRoles={['Parent']}>
              <ParentPayment />
            </ProtectedRoute>
          }
        />

        {/* Admission Officer (AO) Routes */}
        <Route
          path="/ao/templates"
          element={
            <ProtectedRoute allowedRoles={['Admission Officer']}>
              <AOTemplates />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ao/applications"
          element={
            <ProtectedRoute allowedRoles={['Admission Officer']}>
              <AOApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ao/notifications"
          element={
            <ProtectedRoute allowedRoles={['Admission Officer']}>
              <AONotifications />
            </ProtectedRoute>
          }
        />

        {/* Operating Staff (OS) Routes */}
        <Route
          path="/os/documents"
          element={
            <ProtectedRoute allowedRoles={['Operating Staff']}>
              <OSDocuments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/os/allocator"
          element={
            <ProtectedRoute allowedRoles={['Operating Staff']}>
              <OSAllocator />
            </ProtectedRoute>
          }
        />

        {/* Admission Incharge Routes */}
        <Route
          path="/incharge/inbox"
          element={
            <ProtectedRoute allowedRoles={['Admission Incharge']}>
              <InchargeInbox />
            </ProtectedRoute>
          }
        />
        <Route
          path="/incharge/status"
          element={
            <ProtectedRoute allowedRoles={['Admission Incharge']}>
              <InchargeStatus />
            </ProtectedRoute>
          }
        />

        {/* Accounts Routes */}
        <Route
          path="/accounts/payments"
          element={
            <ProtectedRoute allowedRoles={['Accounts']}>
              <AccountsPayments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounts/verify"
          element={
            <ProtectedRoute allowedRoles={['Accounts']}>
              <AccountsVerify />
            </ProtectedRoute>
          }
        />

        {/* Vice Principal Routes */}
        <Route
          path="/vp/queue"
          element={
            <ProtectedRoute allowedRoles={['Vice Principal']}>
              <VPQueue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vp/analytics"
          element={
            <ProtectedRoute allowedRoles={['Vice Principal']}>
              <VPAnalytics />
            </ProtectedRoute>
          }
        />

        {/* Principal Routes */}
        <Route
          path="/principal/approvals"
          element={
            <ProtectedRoute allowedRoles={['Principal']}>
              <PrincipalApprovals />
            </ProtectedRoute>
          }
        />
        <Route
          path="/principal/signatures"
          element={
            <ProtectedRoute allowedRoles={['Principal']}>
              <PrincipalSignatures />
            </ProtectedRoute>
          }
        />
        <Route
          path="/principal/analytics"
          element={
            <ProtectedRoute allowedRoles={['Principal']}>
              <PrincipalAnalytics />
            </ProtectedRoute>
          }
        />

        {/* Common Dashboard Routes */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        {/* Fallbacks */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
