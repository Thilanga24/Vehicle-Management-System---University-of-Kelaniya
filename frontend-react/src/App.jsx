import { Navigate, Route, Routes } from 'react-router-dom'
import LegacyPage from './components/LegacyPage.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* React Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      {/* Aliases for legacy HTML links */}
      <Route path="/login.html" element={<Navigate to="/login" replace />} />
      <Route path="/signup.html" element={<Navigate to="/signup" replace />} />
      <Route path="/admin-dashboard.html" element={<Navigate to="/admin-dashboard" replace />} />

      {/* Keeping legacy wrappers for pages not yet migrated */}
      <Route path="/portal.html" element={<Navigate to="/portal" replace />} />
      <Route path="/dashbord.html" element={<Navigate to="/dashbord" replace />} />
      <Route path="/hod-dashboard.html" element={<Navigate to="/hod-dashboard" replace />} />
      <Route path="/dean-dashboard.html" element={<Navigate to="/dean-dashboard" replace />} />
      <Route path="/sar-dashboard.html" element={<Navigate to="/sar-dashboard" replace />} />
      <Route path="/registrar-dashboard.html" element={<Navigate to="/registrar-dashboard" replace />} />
      <Route path="/lecturer-dashboard-new.html" element={<Navigate to="/lecturer-dashboard" replace />} />
      <Route path="/lecturer-dashboard.html" element={<Navigate to="/lecturer-dashboard" replace />} />

      <Route path="/reservation.html" element={<Navigate to="/reservation" replace />} />
      <Route path="/vehicle-management.html" element={<Navigate to="/vehicle-management" replace />} />
      <Route path="/driver-management.html" element={<Navigate to="/driver-management" replace />} />
      <Route path="/user-management.html" element={<Navigate to="/user-management" replace />} />
      <Route path="/maintenance-management.html" element={<Navigate to="/maintenance-management" replace />} />
      <Route path="/notifications-center.html" element={<Navigate to="/notifications-center" replace />} />
      <Route path="/reports-analytics.html" element={<Navigate to="/reports-analytics" replace />} />

      {/* Legacy Pages */}
      <Route path="/portal" element={<LegacyPage legacyFile="portal.html" title="Vehicle Management System — Portal" />} />
      <Route path="/dashbord" element={<LegacyPage legacyFile="dashbord.html" title="Dashboard" />} />
      <Route path="/dean-dashboard" element={<LegacyPage legacyFile="dean-dashboard.html" title="Dean Dashboard" />} />
      <Route path="/hod-dashboard" element={<LegacyPage legacyFile="hod-dashboard.html" title="HOD Dashboard" />} />
      <Route path="/lecturer-dashboard" element={<LegacyPage legacyFile="lecturer-dashboard-new.html" title="Lecturer Dashboard" />} />
      <Route path="/registrar-dashboard" element={<LegacyPage legacyFile="registrar-dashboard.html" title="Registrar Dashboard" />} />
      <Route path="/sar-dashboard" element={<LegacyPage legacyFile="sar-dashboard.html" title="SAR Dashboard" />} />

      <Route path="/reservation" element={<LegacyPage legacyFile="reservation.html" title="Reservation" />} />
      <Route path="/vehicle-management" element={<LegacyPage legacyFile="vehicle-management.html" title="Vehicle Management" />} />
      <Route path="/driver-management" element={<LegacyPage legacyFile="driver-management.html" title="Driver Management" />} />
      <Route path="/user-management" element={<LegacyPage legacyFile="user-management.html" title="User Management" />} />
      <Route path="/maintenance-management" element={<LegacyPage legacyFile="maintenance-management.html" title="Maintenance Management" />} />
      <Route path="/notifications-center" element={<LegacyPage legacyFile="notifications-center.html" title="Notifications Center" />} />
      <Route path="/reports-analytics" element={<LegacyPage legacyFile="reports-analytics.html" title="Reports & Analytics" />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
