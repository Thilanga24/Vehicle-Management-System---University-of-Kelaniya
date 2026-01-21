# Role-Based Login Testing Guide

## ✅ FIXED: Dashboard Routing Now Works Correctly!

The login system has been updated to properly route each role to their correct dashboard.

---

## 🧪 Test Each Role

### Test 1: Lecturer Login
1. **Open:** `login.html`
2. **Email:** `lecturer@uok.lk`
3. **Password:** `Lecturer@123`
4. **Role:** Select "Lecturer"
5. **Expected Result:** Redirects to `lecturer-dashboard-new.html`
6. **Features Available:**
   - Create vehicle requests
   - View booking history
   - Track approval status
   - View notifications

---

### Test 2: Admin Login
1. **Open:** `login.html`
2. **Email:** `admin@uok.lk`
3. **Password:** `Admin@123`
4. **Role:** Select "Admin"
5. **Expected Result:** Redirects to `admin-dashboard.html`
6. **Features Available:**
   - Vehicle Management
   - Driver Management
   - User Management
   - Reports & Analytics
   - Maintenance Management
   - Notifications Center

---

### Test 3: HOD Login
1. **Open:** `login.html`
2. **Email:** `hod@uok.lk`
3. **Password:** `Hod@123`
4. **Role:** Select "Head of Department"
5. **Expected Result:** Redirects to `hod-dashboard.html`
6. **Features Available:**
   - Approve/reject department requests
   - View departmental statistics
   - Manage department vehicles

---

### Test 4: Dean Login
1. **Open:** `login.html`
2. **Email:** `dean@uok.lk`
3. **Password:** `Dean@123`
4. **Role:** Select "Dean"
5. **Expected Result:** Redirects to `dean-dashboard.html`
6. **Features Available:**
   - Faculty-level approvals
   - View faculty reports
   - Monitor multiple departments

---

### Test 5: SAR Login
1. **Open:** `login.html`
2. **Email:** `sar@uok.lk`
3. **Password:** `Sar@123`
4. **Role:** Select "Senior Assistant Registrar"
5. **Expected Result:** Redirects to `sar-dashboard.html`
6. **Features Available:**
   - Vehicle allocation
   - Driver assignment
   - Operational management
   - Approve requests ≤100km

---

### Test 6: Registrar Login
1. **Open:** `login.html`
2. **Email:** `registrar@uok.lk`
3. **Password:** `Registrar@123`
4. **Role:** Select "Registrar"
5. **Expected Result:** Redirects to `registrar-dashboard.html`
6. **Features Available:**
   - Final approval authority
   - System oversight
   - Budget management
   - Fleet management

---

### Test 7: Driver Login
1. **Open:** `login.html`
2. **Email:** `driver@uok.lk`
3. **Password:** `Driver@123`
4. **Role:** Select "Driver"
5. **Expected Result:** Redirects to `dashbord.html`
6. **Features Available:**
   - View assigned trips
   - Today's schedule
   - Earnings tracking
   - Report issues
   - Vehicle availability check

---

## 🔐 Session Security Testing

### Test Session Protection:
1. Login with any account
2. Copy the dashboard URL
3. Logout
4. Try to access the dashboard URL directly
5. **Expected Result:** Should redirect back to login page

### Test Role Validation:
1. Login as Lecturer
2. Manually change URL to `admin-dashboard.html`
3. **Expected Result:** Should show "Access denied" and redirect to login

---

## 🔄 Navigation Testing

### Test Cross-Page Navigation:
1. Login as **Admin** (`admin@uok.lk`)
2. Click "Vehicle Management" in sidebar
3. Should navigate to `vehicle-management.html`
4. Click back button
5. Should still be logged in

### Test Logout:
1. Login with any account
2. Click "Logout" button at bottom of sidebar
3. **Expected Result:** 
   - Session cleared
   - Redirected to login page
   - Can't go back to dashboard using browser back button

---

## ✅ What's Been Fixed

### Before:
- ❌ Lecturer login redirected to non-existent `lecturer-dashboard.html`
- ❌ Driver dashboard had no session validation
- ❌ Duplicate logout functions causing conflicts

### After:
- ✅ Lecturer → `lecturer-dashboard-new.html` (correct file)
- ✅ Driver → `dashbord.html` (correct file)
- ✅ All dashboards have session validation
- ✅ All dashboards have proper logout function
- ✅ Role-based access control working
- ✅ User names displayed in headers

---

## 🎯 Quick Test Workflow

**Complete System Test (5 minutes):**

1. **Test Login:**
   - Open `login.html`
   - Try `lecturer@uok.lk` / `Lecturer@123` / Role: Lecturer
   - ✅ Should see lecturer dashboard

2. **Test Navigation:**
   - Click "New Request" in sidebar
   - ✅ Should show reservation form

3. **Test Session:**
   - Logout
   - ✅ Should return to login page

4. **Test Different Role:**
   - Login as `admin@uok.lk` / `Admin@123` / Role: Admin
   - ✅ Should see admin dashboard with more options

5. **Test Role Protection:**
   - While logged in as admin
   - Manually navigate to `hod-dashboard.html`
   - ✅ Should be blocked (Access Denied)

---

## 📝 Common Issues & Solutions

### Issue: "Access Denied" after login
**Solution:** Make sure the role dropdown matches the email account:
- `lecturer@uok.lk` → Must select "Lecturer"
- `admin@uok.lk` → Must select "Admin"
- etc.

### Issue: Blank page after login
**Solution:** 
- Check browser console for errors
- Clear browser cache (Ctrl + Shift + Delete)
- Try again

### Issue: Can't logout
**Solution:**
- Check if logout button is at bottom of sidebar
- Click and confirm (some dashboards have confirmation)

### Issue: Login page keeps reappearing
**Solution:**
- Check if JavaScript is enabled
- Try a different browser
- Clear sessionStorage manually (F12 → Console → `sessionStorage.clear()`)

---

## 🎉 Success Criteria

Your system is working correctly if:
- ✅ Each role redirects to correct dashboard
- ✅ Dashboard shows user name from session
- ✅ Navigation links work
- ✅ Logout clears session and redirects to login
- ✅ Can't access dashboards without logging in
- ✅ Can't access other role dashboards (role protection)

---

## 📞 Need Help?

If you encounter any issues:
1. Check browser console (F12) for error messages
2. Verify you're using correct email/password/role combination
3. Clear browser cache and try again
4. Refer to `SYSTEM_INTEGRATION_GUIDE.md` for detailed info

---

**Your Vehicle Management System is fully integrated and ready to use! 🚗💨**
