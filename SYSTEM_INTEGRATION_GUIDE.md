# Vehicle Management System - Integration Guide

## 🎉 System Status: INTEGRATED & READY TO USE!

Your Vehicle Management System has been successfully integrated into a single, cohesive system with proper authentication and navigation.

---

## 🔐 Demo Login Accounts

Use these credentials to access different dashboards:

### 1. **Admin Account**
- **Email:** `admin@uok.lk`
- **Password:** `Admin@123`
- **Role:** Admin
- **Access:** Full system control - vehicle management, driver management, user management, reports, maintenance, notifications

### 2. **Lecturer Account**
- **Email:** `lecturer@uok.lk`
- **Password:** `Lecturer@123`
- **Role:** Lecturer
- **Access:** Create vehicle reservations, view booking history, track approvals

### 3. **HOD (Head of Department) Account**
- **Email:** `hod@uok.lk`
- **Password:** `Hod@123`
- **Role:** HOD
- **Access:** Approve/reject department vehicle requests, view departmental statistics

### 4. **Dean Account**
- **Email:** `dean@uok.lk`
- **Password:** `Dean@123`
- **Role:** Dean
- **Access:** Faculty-level approval for vehicle requests, view faculty reports

### 5. **SAR (Senior Assistant Registrar) Account**
- **Email:** `sar@uok.lk`
- **Password:** `Sar@123`
- **Role:** SAR
- **Access:** Vehicle allocation, driver assignment, operational management

### 6. **Registrar Account**
- **Email:** `registrar@uok.lk`
- **Password:** `Registrar@123`
- **Role:** Registrar
- **Access:** Final approval authority, system oversight, budget management

### 7. **Driver Account**
- **Email:** `driver@uok.lk`
- **Password:** `Driver@123`
- **Role:** Driver
- **Access:** View assigned trips, report issues, update trip status, manage daily schedule

---

## 🚀 How to Use the System

### Step 1: Login
1. Open `login.html` in your browser
2. Select a demo account from the list above
3. Enter the email and password
4. **IMPORTANT:** Select the correct role from the dropdown (must match the account type)
5. Click "Sign In"
6. You will be automatically redirected to your role-specific dashboard

### Step 2: Navigate the System
After logging in, you'll be redirected to your role-specific dashboard. Each dashboard has:
- **Sidebar Navigation:** Quick access to all available features
- **Main Content:** Role-specific information and actions
- **Logout Button:** At the bottom of the sidebar

### Admin Dashboard Features:
- **Dashboard:** System statistics and overview
- **Vehicle Management:** Complete fleet control
- **Driver Management:** Driver operations
- **Reservations:** Booking management
- **User Management:** User operations
- **Reports & Analytics:** System insights
- **Maintenance:** Vehicle maintenance tracking (NEW!)
- **Notifications:** Message center (NEW!)

### Lecturer Dashboard Features:
- **Dashboard:** Personal overview and quick stats
- **New Request:** Create vehicle reservation
- **Emergency Request:** Urgent vehicle needs
- **My Reservations:** Track booking history
- **History:** View past trips
- **Help:** Support and documentation

### HOD/Dean/SAR/Registrar Dashboards:
Each has approval workflows, reports, and management tools specific to their role.

---

## 🔒 Session Management

The system now uses **sessionStorage** to maintain user sessions:
- User stays logged in while browsing different pages
- Session clears automatically on logout
- Session validates on each page load
- Unauthorized access attempts redirect to login

### Session Data Stored:
- `userEmail`: User's email address
- `userName`: User's display name
- `userRole`: User's role/permission level
- `isLoggedIn`: Authentication status
- `loginTime`: Timestamp of login

---

## 🔗 Navigation Links

All pages are now properly connected:

### From Login:
- ✅ Redirects to role-specific dashboard after successful login
- ✅ Shows demo account information
- ✅ Link to signup page

### From Any Dashboard:
- ✅ Navigation links in sidebar to all related interfaces
- ✅ Logout button clears session and returns to login
- ✅ User name displayed in header

### Cross-Page Navigation:
- Admin → Vehicle Management, Driver Management, User Management, Reports, Maintenance, Notifications
- Lecturer → Reservation page
- All → Logout to Login page

---

## 📝 Testing Workflow

### Scenario 1: Lecturer Requests Vehicle
1. Login as **Lecturer** (`lecturer@uok.lk` / `Lecturer@123`)
2. Click "New Request" in sidebar
3. Fill out vehicle request form
4. Submit request
5. Logout

### Scenario 2: HOD Approves Request
1. Login as **HOD** (`hod@uok.lk` / `Hod@123`)
2. View pending requests in dashboard
3. Review request details
4. Approve or reject with comments
5. Logout

### Scenario 3: Admin Manages Fleet
1. Login as **Admin** (`admin@uok.lk` / `Admin@123`)
2. Navigate to "Vehicle Management"
3. View fleet status
4. Navigate to "Maintenance" to see service schedules
5. Navigate to "Notifications" to check alerts
6. Logout

---

## 🛠️ Technical Implementation

### Session Validation (Applied to All Dashboards)
```javascript
window.addEventListener('load', function() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userRole = sessionStorage.getItem('userRole');
    
    if (!isLoggedIn || isLoggedIn !== 'true') {
        alert('Please log in to access the dashboard.');
        window.location.href = 'login.html';
        return;
    }
    
    // Role-specific validation
    if (userRole !== 'expectedRole') {
        alert('Access denied.');
        window.location.href = 'login.html';
        return;
    }
});
```

### Logout Function (Applied to All Dashboards)
```javascript
function logout() {
    sessionStorage.clear();
    localStorage.clear();
    window.location.href = 'login.html';
}
```

### Login Authentication
```javascript
// Validates credentials against demo accounts
// Stores session data in sessionStorage
// Redirects to role-appropriate dashboard
```

---

## ✅ What's Been Integrated

### ✅ Login System
- Demo account validation
- Role-based routing
- Session creation
- Demo account info display

### ✅ Dashboard Protection
- Session validation on all dashboards
- Role verification
- Auto-redirect for unauthorized access
- User name display

### ✅ Navigation System
- Working sidebar links on all dashboards
- Proper logout functionality
- Cross-page navigation maintained

### ✅ New Interfaces Added
- Maintenance Management (maintenance-management.html)
- Notifications Center (notifications-center.html)

### ✅ Updated Dashboards
- admin-dashboard.html
- lecturer-dashboard-new.html
- hod-dashboard.html
- dean-dashboard.html
- sar-dashboard.html
- registrar-dashboard.html

---

## 🎯 Quick Start

1. **Open** `login.html` in your browser
2. **Use demo account:** `admin@uok.lk` / `Admin@123` / Role: Admin
3. **Explore** the admin dashboard and all linked pages
4. **Logout** and try other roles

---

## 📊 System Architecture

```
login.html (Entry Point)
    ↓
    ├─→ admin@uok.lk → admin-dashboard.html → Vehicle/Driver/User/Reports/Maintenance/Notifications
    ├─→ lecturer@uok.lk → lecturer-dashboard-new.html → Reservations/History
    ├─→ hod@uok.lk → hod-dashboard.html → Department Approvals
    ├─→ dean@uok.lk → dean-dashboard.html → Faculty Approvals
    ├─→ sar@uok.lk → sar-dashboard.html → Vehicle Allocations
    ├─→ registrar@uok.lk → registrar-dashboard.html → Final Approvals
    └─→ driver@uok.lk → dashbord.html → Trips/Schedule/Earnings
```

---

## 🔧 Files Modified

1. **login.html** - Added demo accounts and session management
2. **admin-dashboard.html** - Added session validation, logout function, navigation links
3. **lecturer-dashboard-new.html** - Added session validation and logout
4. **hod-dashboard.html** - Added session validation and logout
5. **dean-dashboard.html** - Added session validation and logout
6. **sar-dashboard.html** - Added session validation and logout
7. **registrar-dashboard.html** - Added session validation and logout
8. **maintenance-management.html** - Created new interface
9. **notifications-center.html** - Created new interface

---

## 💡 Tips

- **Clear Cache:** If you experience login issues, clear browser cache
- **Role Matching:** Always select the correct role matching your email
- **Session Timeout:** Session persists until manual logout or browser close
- **Demo Data:** All data is frontend-only (no backend yet)

---

## 🎓 Educational Purpose

This system demonstrates:
- ✅ Authentication & Authorization
- ✅ Session Management
- ✅ Role-Based Access Control (RBAC)
- ✅ Multi-Page Navigation
- ✅ Responsive Dashboard Design
- ✅ Frontend State Management

---

## 📞 Support

For issues or questions about the system:
1. Check this guide first
2. Verify you're using correct demo credentials
3. Ensure role selection matches account type
4. Clear browser cache if issues persist

---

**Enjoy your integrated Vehicle Management System! 🚗💨**
