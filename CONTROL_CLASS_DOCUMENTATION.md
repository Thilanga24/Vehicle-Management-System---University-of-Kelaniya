# 🎮 Control Class Diagram Documentation
**Vehicle Management System - University of Kelaniya**  
**Date:** October 18, 2025  
**Purpose:** Complete specification of all control classes

---

## 📋 TABLE OF CONTENTS
1. [Overview](#overview)
2. [Authentication Controllers](#authentication-controllers)
3. [User Management Controllers](#user-management-controllers)
4. [Vehicle Management Controllers](#vehicle-management-controllers)
5. [Reservation Management Controllers](#reservation-management-controllers)
6. [Maintenance Controllers](#maintenance-controllers)
5. [Notification Controllers](#notification-controllers)
8. [Reporting Controllers](#reporting-controllers)
9. [Dashboard Controllers](#dashboard-controllers)
10. [Validation Controllers](#validation-controllers)
11. [Controller Interaction Flow](#controller-interaction-flow)

---

## 🎯 OVERVIEW

### What are Control Classes?
Control classes (also called Controller classes) are part of the **MVC (Model-View-Controller)** architecture. They:
- **Handle business logic** - Process data and enforce business rules
- **Coordinate activities** - Orchestrate between UI (boundary) and data (entity)
- **Manage workflows** - Control the flow of operations
- **Implement use cases** - Realize system functionality

### Controller Types in This System:
1. **Core Controllers** - Authentication, User, Dashboard
2. **Resource Controllers** - Vehicle, Driver management
3. **Workflow Controllers** - Reservation, Approval processing
4. **Operational Controllers** - Maintenance, Notifications, Reports
5. **Service Controllers** - Support services (Validation, Email, SMS)

---

## 🔐 AUTHENTICATION CONTROLLERS

### **1. AuthenticationController**
**Purpose:** Manages user authentication and authorization

**Attributes:**
```java
- sessionManager: SessionManager        // Manages user sessions
- tokenGenerator: TokenGenerator        // Generates JWT tokens
```

**Methods:**
```java
+ authenticateUser(email: String, password: String): AuthResponse
    // Validates credentials and creates authenticated session
    // Returns: { success: Boolean, token: String, user: User }

+ logout(userId: String): Boolean
    // Invalidates user session and cleans up tokens
    // Returns: true if logout successful

+ validateSession(token: String): Boolean
    // Checks if session token is valid and not expired
    // Returns: true if session is valid

+ refreshAuthToken(oldToken: String): String
    // Generates new token before old one expires
    // Returns: new JWT token

+ resetPassword(email: String): Boolean
    // Initiates password reset process
    // Sends reset link via email

+ changePassword(userId: String, oldPassword: String, newPassword: String): Boolean
    // Changes user password after validating old password
    // Returns: true if password changed successfully

+ verifyEmail(token: String): Boolean
    // Verifies user email using verification token
    // Returns: true if email verified
```

**Business Rules:**
- Password must meet strength requirements (8+ chars, mixed case, numbers, special chars)
- Failed login attempts limited to 5 per 15 minutes
- Session expires after 7 days of inactivity
- Password reset token valid for 1 hour

**Interactions:**
- Uses: `SessionManager`, `UserController`, `NotificationController`
- Called by: Login UI, Registration UI, Dashboard

---

### **2. SessionManager**
**Purpose:** Manages active user sessions

**Attributes:**
```java
- activeSessions: Map<String, Session>  // Stores active sessions
```

**Methods:**
```java
+ createSession(userId: String): Session
    // Creates new session for authenticated user
    // Generates unique session ID and stores in map

+ invalidateSession(sessionId: String): Boolean
    // Removes session from active sessions
    // Called on logout or session expiry

+ getSession(sessionId: String): Session
    // Retrieves session details by session ID
    // Returns null if session doesn't exist

+ isSessionValid(sessionId: String): Boolean
    // Checks if session exists and hasn't expired
    // Returns: true if valid

+ extendSession(sessionId: String): Boolean
    // Extends session expiration time
    // Called on user activity

+ cleanExpiredSessions(): void
    // Background job to remove expired sessions
    // Runs every hour
```

**Session Object Structure:**
```java
Session {
    sessionId: String
    userId: String
    createdAt: DateTime
    expiresAt: DateTime
    lastActivity: DateTime
    ipAddress: String
    userAgent: String
}
```

---

## 👥 USER MANAGEMENT CONTROLLERS

### **3. UserController**
**Purpose:** Manages user accounts and profiles

**Attributes:**
```java
- userValidator: UserValidator          // Validates user data
- roleManager: RoleManager              // Manages user roles
```

**Methods:**
```java
+ createUser(userData: UserData): User
    // Creates new user account
    // Validates email uniqueness, password strength
    // Sends welcome email
    // Returns: created User object

+ updateUser(userId: String, updates: UserUpdates): Boolean
    // Updates user profile information
    // Validates updated data
    // Returns: true if update successful

+ deleteUser(userId: String): Boolean
    // Soft delete user account (marks as inactive)
    // Removes from active user list
    // Returns: true if deleted

+ getUserById(userId: String): User
    // Retrieves user by ID
    // Returns: User object or null

+ getUserList(filters: UserFilter): User[]
    // Gets list of users with optional filters
    // Filters: role, department, status, search term
    // Returns: array of User objects

+ assignRole(userId: String, role: String): Boolean
    // Assigns new role to user
    // Updates permissions accordingly
    // Returns: true if role assigned

+ activateUser(userId: String): Boolean
    // Activates deactivated user account
    // Sends activation email
    // Returns: true if activated

+ deactivateUser(userId: String): Boolean
    // Deactivates user account (soft delete)
    // User cannot login but data preserved
    // Returns: true if deactivated
```

**Business Rules:**
- Email must be unique across system
- User can only have one role at a time
- Deactivated users cannot login but data preserved
- Admin cannot delete own account
- Employee ID must be unique

---

### **4. RoleManager**
**Purpose:** Manages role-based permissions

**Attributes:**
```java
- rolePermissions: Map<String, Permission[]>  // Role to permissions mapping
```

**Methods:**
```java
+ assignRole(userId: String, role: String): Boolean
    // Assigns role to user
    // Updates user's permissions based on role

+ getRolePermissions(role: String): Permission[]
    // Gets all permissions for a specific role
    // Returns: array of Permission objects

+ validatePermission(userId: String, action: String): Boolean
    // Checks if user has permission for action
    // Returns: true if user can perform action

+ getUsersByRole(role: String): User[]
    // Gets all users with specific role
    // Returns: array of User objects
```

**Role Hierarchy:**
```
Admin (Full Access)
  ├── User Management
  ├── Vehicle Management
  ├── Driver Management
  ├── Maintenance Management
  ├── Reports & Analytics
  └── System Configuration

Lecturer (Basic Access)
  ├── Create Reservations
  ├── View Own Reservations
  └── View Profile

HOD (Approval Level 1)
  ├── Dashboard Access
  ├── Approve Department Reservations
  └── View Department Reports

Dean (Approval Level 2)
  ├── Dashboard Access
  ├── Approve Faculty Reservations
  └── View Faculty Reports

SAR (Approval Level 3 + Operations)
  ├── Dashboard Access
  ├── Vehicle Management
  ├── Driver Management
  └── Approve Reservations

Registrar (Approval Level 4 + Oversight)
  ├── Dashboard Access
  ├── Final Approval
  ├── Vehicle Management
  └── University-wide Reports
```

---

## 🚗 VEHICLE MANAGEMENT CONTROLLERS

### **5. VehicleController**
**Purpose:** Manages vehicle inventory and operations

**Attributes:**
```java
- vehicleValidator: VehicleValidator        // Validates vehicle data
- availabilityChecker: AvailabilityChecker  // Checks vehicle availability
```

**Methods:**
```java
+ addVehicle(vehicleData: VehicleData): Vehicle
    // Adds new vehicle to system
    // Validates registration number uniqueness
    // Uploads vehicle image
    // Returns: created Vehicle object

+ updateVehicle(vehicleId: String, updates: VehicleUpdates): Boolean
    // Updates vehicle information
    // Can update: make, model, seats, status, mileage
    // Returns: true if updated

+ deleteVehicle(vehicleId: String): Boolean
    // Removes vehicle from system
    // Checks no active reservations
    // Returns: true if deleted

+ getVehicleById(vehicleId: String): Vehicle
    // Retrieves vehicle by ID
    // Returns: Vehicle object with full details

+ getAllVehicles(filters: VehicleFilter): Vehicle[]
    // Gets list of vehicles with filters
    // Filters: type, status, seats, availability
    // Returns: array of Vehicle objects

+ updateVehicleStatus(vehicleId: String, status: String): Boolean
    // Updates vehicle status (available, in_use, maintenance)
    // Triggers notifications if status changed
    // Returns: true if updated

+ getAvailableVehicles(date: Date, time: Time): Vehicle[]
    // Gets vehicles available for specific date/time
    // Checks existing reservations and maintenance
    // Returns: array of available Vehicle objects

+ searchVehicles(criteria: SearchCriteria): Vehicle[]
    // Searches vehicles by multiple criteria
    // Criteria: registration number, type, make, model
    // Returns: matching Vehicle objects

+ assignVehicle(reservationId: String, vehicleId: String): Boolean
    // Assigns vehicle to approved reservation
    // Updates vehicle status to "in_use"
    // Returns: true if assigned
```

**Business Rules:**
- Registration number must be unique
- Vehicle cannot be deleted if has active reservations
- Status changes must be logged
- Vehicle on maintenance cannot be reserved
- Seat capacity must be > 0

---

### **6. AvailabilityChecker**
**Purpose:** Checks and manages vehicle availability

**Attributes:**
```java
- conflictDetector: ConflictDetector    // Detects scheduling conflicts
```

**Methods:**
```java
+ checkAvailability(vehicleId: String, startDate: Date, endDate: Date): Boolean
    // Checks if vehicle is available for date range
    // Considers: existing reservations, maintenance schedule
    // Returns: true if available

+ getAvailableVehicles(date: Date, time: Time, type: String): Vehicle[]
    // Gets all vehicles available at specific date/time
    // Filters by vehicle type if provided
    // Returns: array of available Vehicle objects

+ detectConflicts(vehicleId: String, dateRange: DateRange): Conflict[]
    // Detects all conflicts for vehicle in date range
    // Returns: array of Conflict objects

+ reserveVehicle(vehicleId: String, reservationId: String): Boolean
    // Locks vehicle for reservation
    // Prevents double-booking
    // Returns: true if reserved

+ releaseVehicle(vehicleId: String): Boolean
    // Releases vehicle after reservation complete
    // Changes status back to "available"
    // Returns: true if released
```

**Conflict Detection Logic:**
```
Conflict exists if:
1. Vehicle has overlapping reservation (same date/time)
2. Vehicle scheduled for maintenance
3. Vehicle status is not "available"
4. Vehicle is retired or inactive
```

---

### **7. DriverController**
**Purpose:** Manages driver information and assignments

**Attributes:**
```java
- driverValidator: DriverValidator      // Validates driver data
```

**Methods:**
```java
+ addDriver(driverData: DriverData): Driver
    // Adds new driver to system
    // Validates license number uniqueness
    // Checks license expiry date
    // Returns: created Driver object

+ updateDriver(driverId: String, updates: DriverUpdates): Boolean
    // Updates driver information
    // Can update: contact, license info, status
    // Returns: true if updated

+ deleteDriver(driverId: String): Boolean
    // Removes driver from system
    // Checks no active vehicle assignments
    // Returns: true if deleted

+ getDriverById(driverId: String): Driver
    // Retrieves driver by ID
    // Returns: Driver object with details

+ getAllDrivers(filters: DriverFilter): Driver[]
    // Gets list of drivers with filters
    // Filters: status, availability, license expiry
    // Returns: array of Driver objects

+ assignDriver(vehicleId: String, driverId: String): Boolean
    // Assigns driver to vehicle
    // Checks driver availability
    // Updates vehicle assignment
    // Returns: true if assigned

+ checkDriverAvailability(driverId: String, date: Date): Boolean
    // Checks if driver is available on date
    // Considers: existing assignments, leave status
    // Returns: true if available

+ updateLicenseInfo(driverId: String, license: License): Boolean
    // Updates driver's license information
    // Validates license expiry date
    // Sends alert if license expiring soon
    // Returns: true if updated
```

**Business Rules:**
- License number must be unique
- License cannot be expired
- Driver can only be assigned to one vehicle at a time
- Alert generated 30 days before license expiry
- Driver on leave cannot be assigned

---

## 📋 RESERVATION MANAGEMENT CONTROLLERS

### **8. ReservationController**
**Purpose:** Manages vehicle reservation requests

**Attributes:**
```java
- reservationValidator: ReservationValidator    // Validates reservation data
- approvalWorkflow: ApprovalWorkflowController  // Manages approval process
```

**Methods:**
```java
+ createReservation(reservationData: ReservationData): Reservation
    // Creates new reservation request
    // Validates: passenger count, destination, dates
    // Checks vehicle availability
    // Initiates approval workflow
    // Returns: created Reservation object

+ updateReservation(reservationId: String, updates: ReservationUpdates): Boolean
    // Updates pending reservation details
    // Only allowed before approval starts
    // Returns: true if updated

+ cancelReservation(reservationId: String, reason: String): Boolean
    // Cancels reservation
    // Can cancel: pending, approved (not completed)
    // Releases vehicle if assigned
    // Sends notifications to all approvers
    // Returns: true if cancelled

+ getReservationById(reservationId: String): Reservation
    // Retrieves reservation by ID
    // Returns: Reservation object with full details

+ getUserReservations(userId: String): Reservation[]
    // Gets all reservations for specific user
    // Returns: array of Reservation objects

+ getReservationHistory(userId: String, dateRange: DateRange): Reservation[]
    // Gets user's reservation history with date filter
    // Returns: array of completed/cancelled Reservation objects

+ checkDoubleBooking(vehicleId: String, dateRange: DateRange): Boolean
    // Checks if vehicle has conflicting reservation
    // Returns: true if double-booking detected

+ rescheduleReservation(reservationId: String, newDate: Date, newTime: Time): Boolean
    // Reschedules existing reservation to new date/time
    // Checks new date availability
    // Requires re-approval
    // Returns: true if rescheduled

+ getUpcomingReservations(userId: String): Reservation[]
    // Gets user's upcoming reservations
    // Returns: future reservations sorted by date
```

**Reservation States:**
```
pending → hod_approved → dean_approved → sar_approved → 
registrar_approved → in_progress → completed

Alternative paths:
pending → rejected (by any approver)
approved → cancelled (by user or admin)
```

---

### **9. ApprovalWorkflowController**
**Purpose:** Manages multi-level approval process

**Attributes:**
```java
- approvalChain: ApprovalChain              // Defines approval sequence
- notificationController: NotificationController  // Sends notifications
```

**Methods:**
```java
+ initiateApproval(reservationId: String): Boolean
    // Starts approval workflow
    // Sets status to "pending"
    // Notifies first approver (HOD)
    // Returns: true if initiated

+ processApproval(reservationId: String, approverId: String, action: String): Boolean
    // Processes approval or rejection
    // Actions: "approve", "reject"
    // If approved: forwards to next level
    // If rejected: ends workflow with reason
    // Returns: true if processed

+ forwardToNextApprover(reservationId: String): Boolean
    // Forwards reservation to next approval level
    // Sequence: HOD → Dean → SAR → Registrar
    // Sends notification to next approver
    // Returns: true if forwarded

+ getApprovalStatus(reservationId: String): ApprovalStatus
    // Gets current approval status
    // Returns: { level, approver, status, comments }

+ getPendingApprovals(approverId: String): Reservation[]
    // Gets all pending approvals for approver
    // Based on approver's role and department
    // Returns: array of pending Reservation objects

+ getApprovalHistory(reservationId: String): Approval[]
    // Gets complete approval history for reservation
    // Shows all approval actions and comments
    // Returns: array of Approval records

+ rollbackApproval(reservationId: String, level: Integer): Boolean
    // Rolls back approval to specific level
    // Used when correction needed
    // Returns: true if rolled back
```

**Approval Chain Logic:**
```
Level 1: HOD (Head of Department)
  - Approves for own department only
  - Can approve/reject within 48 hours

Level 2: Dean
  - Approves for entire faculty
  - Reviews HOD-approved requests

Level 3: SAR (Senior Assistant Registrar)
  - Assigns vehicle to reservation
  - Verifies vehicle availability

Level 4: Registrar (Final Authority)
  - Final approval for all reservations
  - Can override any decision
```

---

### **10. ApprovalChain**
**Purpose:** Defines and manages approval sequence

**Attributes:**
```java
- approvalLevels: Map<Integer, String>  // Maps level to role
```

**Methods:**
```java
+ getNextApprover(currentLevel: Integer): String
    // Returns next approver role in chain
    // Level 1 → HOD, Level 2 → Dean, etc.

+ validateApprovalLevel(userId: String, level: Integer): Boolean
    // Checks if user can approve at this level
    // Validates user role matches required level

+ getApprovalSequence(): String[]
    // Returns complete approval sequence
    // Returns: ["HOD", "Dean", "SAR", "Registrar"]

+ isApprovalComplete(reservationId: String): Boolean
    // Checks if all approvals completed
    // Returns: true if reached Registrar approval
```

---

## 🔧 MAINTENANCE CONTROLLERS

### **11. MaintenanceController**
**Purpose:** Manages vehicle maintenance and service scheduling

**Attributes:**
```java
- maintenanceScheduler: MaintenanceScheduler  // Schedules services
- costTracker: CostTracker                    // Tracks costs
```

**Methods:**
```java
+ scheduleMaintenance(vehicleId: String, date: Date, type: String): Maintenance
    // Schedules new maintenance service
    // Types: routine, repair, inspection, emergency
    // Updates vehicle status to "maintenance"
    // Returns: created Maintenance object

+ updateMaintenanceStatus(maintenanceId: String, status: String): Boolean
    // Updates maintenance status
    // Statuses: scheduled, in_progress, completed, cancelled
    // Returns: true if updated

+ completeMaintenance(maintenanceId: String, cost: Double, notes: String): Boolean
    // Marks maintenance as completed
    // Records actual cost and completion notes
    // Updates vehicle mileage
    // Changes vehicle status back to "available"
    // Returns: true if completed

+ getMaintenanceHistory(vehicleId: String): Maintenance[]
    // Gets complete maintenance history for vehicle
    // Returns: array of Maintenance records sorted by date

+ getUpcomingMaintenance(): Maintenance[]
    // Gets all upcoming scheduled maintenance
    // Returns: array of future Maintenance records

+ cancelMaintenance(maintenanceId: String): Boolean
    // Cancels scheduled maintenance
    // Releases vehicle back to available status
    // Returns: true if cancelled

+ getMileageBasedAlerts(): Alert[]
    // Gets alerts for vehicles due for service
    // Based on: every 5000 km, annual service
    // Returns: array of Alert objects
```

**Business Rules:**
- Routine maintenance every 5000 km or 6 months
- Annual inspection required
- Vehicle on maintenance cannot be reserved
- Cost tracking required for all services
- Service provider information must be recorded

---

### **12. MaintenanceScheduler**
**Purpose:** Automates maintenance scheduling and alerts

**Attributes:**
```java
- alertGenerator: AlertGenerator        // Generates maintenance alerts
```

**Methods:**
```java
+ scheduleRecurringMaintenance(vehicleId: String, frequency: String): Boolean
    // Sets up recurring maintenance schedule
    // Frequencies: monthly, quarterly, semi-annual, annual
    // Returns: true if scheduled

+ checkMaintenanceDue(vehicleId: String): Boolean
    // Checks if vehicle is due for maintenance
    // Based on: mileage, last service date
    // Returns: true if maintenance due

+ generateMaintenanceAlerts(): Alert[]
    // Generates alerts for all vehicles due for service
    // Runs daily as background job
    // Returns: array of Alert objects

+ calculateNextServiceDate(vehicleId: String): Date
    // Calculates next service date based on schedule
    // Considers: last service, mileage, service type
    // Returns: next service Date
```

**Maintenance Alert Rules:**
```
1. 7 days before scheduled service
2. Every 5000 km traveled
3. After any major repair
4. Annual inspection due date
5. License/insurance expiry (if applicable)
```

---

## 📢 NOTIFICATION CONTROLLERS

### **13. NotificationController**
**Purpose:** Manages all system notifications

**Attributes:**
```java
- emailService: EmailService            // Handles email sending
- smsService: SMSService                // Handles SMS sending
```

**Methods:**
```java
+ sendNotification(userId: String, message: String, type: String): Boolean
    // Sends in-app notification to user
    // Types: approval, reminder, alert, info
    // Creates notification record in database
    // Returns: true if sent

+ sendEmail(email: String, subject: String, body: String): Boolean
    // Sends email to specified address
    // Uses email templates for consistent formatting
    // Returns: true if email sent successfully

+ sendSMS(phone: String, message: String): Boolean
    // Sends SMS to phone number
    // Limited to critical notifications (approval, rejection)
    // Returns: true if SMS sent

+ sendBulkNotification(userIds: String[], message: String): Boolean
    // Sends same notification to multiple users
    // Used for system announcements
    // Returns: true if all sent successfully

+ createNotification(notificationData: NotificationData): Notification
    // Creates notification record in database
    // Visible in user's notification center
    // Returns: created Notification object

+ getUserNotifications(userId: String): Notification[]
    // Gets all notifications for user
    // Returns: array ordered by date (newest first)

+ markAsRead(notificationId: String): Boolean
    // Marks notification as read
    // Updates read status and timestamp
    // Returns: true if marked

+ deleteNotification(notificationId: String): Boolean
    // Deletes notification from user's list
    // Returns: true if deleted
```

**Notification Triggers:**
```
1. Reservation Status Changes:
   - Reservation created → Notify approvers
   - Approved by HOD → Notify Dean
   - Approved by Dean → Notify SAR
   - Approved by SAR → Notify Registrar
   - Final approval → Notify lecturer
   - Rejected → Notify lecturer with reason

2. Maintenance Alerts:
   - Service due → Notify admin
   - Service completed → Notify admin
   - Emergency maintenance → Notify admin + SAR

3. System Events:
   - New user registration → Notify admin
   - Role changed → Notify affected user
   - Password reset → Notify user

4. Reminders:
   - Upcoming reservation → Notify lecturer (1 day before)
   - Pending approval → Notify approvers (48 hours)
   - License expiry → Notify driver (30 days before)
```

---

### **14. EmailService**
**Purpose:** Handles email sending functionality

**Attributes:**
```java
- smtpConfig: SMTPConfig              // SMTP server configuration
- templateManager: TemplateManager    // Manages email templates
```

**Methods:**
```java
+ sendEmail(to: String, subject: String, body: String, attachments: File[]): Boolean
    // Sends email with optional attachments
    // Uses configured SMTP server
    // Returns: true if sent successfully

+ sendTemplateEmail(to: String, templateId: String, data: Map): Boolean
    // Sends email using predefined template
    // Templates: welcome, approval, rejection, reminder
    // Replaces placeholders with actual data
    // Returns: true if sent

+ validateEmail(email: String): Boolean
    // Validates email format
    // Returns: true if valid email address
```

**Email Templates:**
```
1. welcome_email
   - Subject: Welcome to Vehicle Management System
   - Includes: username, initial password, login link

2. reservation_created
   - Subject: Reservation Request Submitted
   - Includes: reservation details, expected approval time

3. reservation_approved
   - Subject: Reservation Approved
   - Includes: vehicle details, driver info, departure time

4. reservation_rejected
   - Subject: Reservation Request Rejected
   - Includes: rejection reason, alternative options

5. password_reset
   - Subject: Password Reset Request
   - Includes: reset link (valid 1 hour)

6. maintenance_alert
   - Subject: Vehicle Maintenance Due
   - Includes: vehicle details, recommended service date
```

---

### **15. SMSService**
**Purpose:** Handles SMS notifications

**Attributes:**
```java
- smsGateway: SMSGateway              // SMS provider gateway
```

**Methods:**
```java
+ sendSMS(phone: String, message: String): Boolean
    // Sends SMS to single recipient
    // Uses configured SMS gateway (Twilio, Dialog, etc.)
    // Returns: true if sent

+ sendBulkSMS(phones: String[], message: String): Boolean
    // Sends same SMS to multiple recipients
    // Returns: true if all sent successfully

+ validatePhoneNumber(phone: String): Boolean
    // Validates phone number format
    // Returns: true if valid phone number
```

**SMS Use Cases:**
```
1. Critical Approvals:
   - "Your reservation has been approved. Vehicle: [reg_no], Date: [date]"

2. Urgent Rejections:
   - "Your reservation was rejected. Reason: [reason]. Contact office for details."

3. Reminders:
   - "Reminder: Vehicle reservation tomorrow at [time]. Vehicle: [reg_no]"

4. Maintenance Alerts:
   - "Vehicle [reg_no] requires immediate service. Current status: [status]"
```

---

## 📊 REPORTING CONTROLLERS

### **16. ReportController**
**Purpose:** Generates reports and analytics

**Attributes:**
```java
- reportGenerator: ReportGenerator      // Generates various reports
- dataAggregator: DataAggregator        // Aggregates data
```

**Methods:**
```java
+ generateReport(type: String, dateRange: DateRange, filters: ReportFilter): Report
    // Generates report of specified type
    // Types: usage, cost, vehicle_utilization, department
    // Applies filters and date range
    // Returns: Report object

+ getUsageStatistics(period: String): Statistics
    // Gets usage statistics for period
    // Periods: daily, weekly, monthly, yearly
    // Returns: Statistics object with metrics

+ getVehicleUtilization(vehicleId: String): Report
    // Generates utilization report for specific vehicle
    // Metrics: days used, idle days, maintenance days
    // Returns: Report object

+ getDepartmentUsage(department: String): Report
    // Generates usage report for department
    // Metrics: total reservations, most used vehicles
    // Returns: Report object

+ exportToPDF(reportId: String): File
    // Exports generated report to PDF format
    // Returns: PDF File object

+ exportToExcel(reportId: String): File
    // Exports generated report to Excel format
    // Returns: Excel File object

+ scheduleReport(reportConfig: ReportConfig): Boolean
    // Schedules automatic report generation
    // Frequencies: daily, weekly, monthly
    // Sends via email on schedule
    // Returns: true if scheduled
```

**Report Types:**
```
1. Usage Report:
   - Total reservations
   - Reservations by department
   - Peak usage times
   - Most requested vehicles

2. Cost Analysis Report:
   - Maintenance costs by vehicle
   - Fuel costs (if tracked)
   - Total operational costs
   - Cost per kilometer

3. Vehicle Utilization Report:
   - Usage percentage per vehicle
   - Idle time analysis
   - Maintenance downtime
   - Recommendations for fleet optimization

4. Department Usage Report:
   - Reservations per department
   - Average trip duration
   - Most frequent destinations
   - Budget analysis

5. Approval Metrics Report:
   - Average approval time
   - Rejection rates
   - Bottlenecks in approval chain
   - Approver performance

6. Maintenance Report:
   - Service history per vehicle
   - Total maintenance costs
   - Preventive vs. emergency repairs
   - Upcoming maintenance schedule
```

---

### **17. ReportGenerator**
**Purpose:** Generates formatted reports

**Attributes:**
```java
- pdfGenerator: PDFGenerator            // Generates PDF reports
- excelGenerator: ExcelGenerator        // Generates Excel reports
```

**Methods:**
```java
+ createUsageReport(dateRange: DateRange): Report
    // Creates comprehensive usage report
    // Includes charts and graphs

+ createCostAnalysisReport(dateRange: DateRange): Report
    // Creates cost analysis report
    // Breakdown by vehicle, service type

+ createCustomReport(parameters: ReportParameters): Report
    // Creates custom report based on parameters
    // Flexible field selection

+ formatReportData(data: RawData): FormattedData
    // Formats raw data for report display
    // Applies formatting rules, calculations
```

---

### **18. DataAggregator**
**Purpose:** Aggregates data for reports and analytics

**Attributes:**
```java
- statisticsCalculator: StatisticsCalculator    // Calculates statistics
```

**Methods:**
```java
+ aggregateUsageData(dateRange: DateRange): AggregatedData
    // Aggregates usage data for date range
    // Groups by: day, week, month, vehicle, department

+ calculateStatistics(data: RawData): Statistics
    // Calculates statistical metrics
    // Metrics: mean, median, mode, trends

+ getTrendAnalysis(period: String): TrendData
    // Analyzes trends over time period
    // Identifies: increasing/decreasing patterns

+ getVehicleMetrics(vehicleId: String): Metrics
    // Calculates metrics for specific vehicle
    // Metrics: utilization rate, cost per km, reliability
```

---

## 📱 DASHBOARD CONTROLLERS

### **19. DashboardController**
**Purpose:** Manages dashboard displays

**Attributes:**
```java
- widgetManager: WidgetManager          // Manages dashboard widgets
- dataCache: DataCache                  // Caches dashboard data
```

**Methods:**
```java
+ loadDashboard(userId: String, role: String): Dashboard
    // Loads role-specific dashboard for user
    // Returns customized Dashboard object

+ refreshDashboard(userId: String): Dashboard
    // Refreshes dashboard data
    // Fetches latest statistics and updates

+ getDashboardStats(userId: String, dateRange: DateRange): Statistics
    // Gets dashboard statistics for date range
    // Returns: Statistics object

+ updateDashboardPreferences(userId: String, prefs: Preferences): Boolean
    // Updates user's dashboard preferences
    // Preferences: widget layout, default filters
    // Returns: true if updated

+ getWidgets(role: String): Widget[]
    // Gets widgets available for role
    // Returns: array of Widget configurations
```

**Dashboard by Role:**
```
Admin Dashboard:
  - Total users count
  - Total vehicles count
  - Pending reservations count
  - Active reservations count
  - Maintenance alerts
  - System activity log

Lecturer Dashboard:
  - My reservations (upcoming, pending, approved)
  - Quick reserve button
  - Notification center
  - Reservation history

HOD Dashboard:
  - Pending approvals (department)
  - Approved reservations (department)
  - Department usage statistics
  - Quick approve/reject buttons

Dean Dashboard:
  - Pending approvals (faculty)
  - Faculty usage statistics
  - Approval history
  - Faculty reports

SAR Dashboard:
  - Vehicle status overview
  - Pending vehicle assignments
  - Maintenance schedule
  - Driver assignments
  - Fleet utilization metrics

Registrar Dashboard:
  - Final approvals pending
  - University-wide statistics
  - All active reservations
  - System reports
  - Budget overview
```

---

### **20. WidgetManager**
**Purpose:** Manages dashboard widgets

**Methods:**
```java
+ getWidgetsByRole(role: String): Widget[]
    // Returns widgets available for role
    // Different widgets for different roles

+ updateWidget(widgetId: String, data: WidgetData): Boolean
    // Updates widget with new data
    // Used for real-time updates

+ addWidget(userId: String, widgetConfig: WidgetConfig): Boolean
    // Adds custom widget to user's dashboard
    // Returns: true if added

+ removeWidget(widgetId: String): Boolean
    // Removes widget from dashboard
    // Returns: true if removed
```

---

## ✅ VALIDATION CONTROLLERS

### **21. ValidationController**
**Purpose:** Validates user inputs and data

**Methods:**
```java
+ validateUserInput(field: String, value: String): ValidationResult
    // Validates any input field
    // Returns: { isValid: Boolean, error: String }

+ validateEmail(email: String): Boolean
    // Validates email format
    // Pattern: user@domain.com

+ validatePassword(password: String): Boolean
    // Validates password strength
    // Rules: 8+ chars, uppercase, lowercase, number, special char

+ validatePhoneNumber(phone: String): Boolean
    // Validates phone number format
    // Format: +94XXXXXXXXX or 0XXXXXXXXX

+ validateDate(date: String): Boolean
    // Validates date format and logic
    // Checks: valid date, not in past (for reservations)

+ validateVehicleData(data: VehicleData): ValidationResult
    // Validates complete vehicle data
    // Checks: required fields, data types, ranges
```

---

### **22. ConflictDetector**
**Purpose:** Detects scheduling conflicts

**Methods:**
```java
+ detectReservationConflicts(vehicleId: String, dateRange: DateRange): Conflict[]
    // Detects all conflicts for vehicle in date range
    // Returns: array of Conflict objects

+ detectDoubleBooking(reservationData: ReservationData): Boolean
    // Checks if reservation creates double-booking
    // Returns: true if conflict exists

+ validateDateRange(startDate: Date, endDate: Date): Boolean
    // Validates date range is logical
    // Checks: end date after start date, not in past
    // Returns: true if valid
```

---

## 🔄 CONTROLLER INTERACTION FLOW

### **Use Case 1: User Login**
```
1. User enters credentials in Login UI
2. AuthenticationController.authenticateUser(email, password)
3. UserController.getUserByEmail(email)
4. Validate password hash
5. SessionManager.createSession(userId)
6. Generate JWT token
7. Return token to UI
8. DashboardController.loadDashboard(userId, role)
9. Display role-specific dashboard
```

### **Use Case 2: Create Reservation**
```
1. Lecturer fills reservation form
2. ReservationController.createReservation(data)
3. ValidationController.validateReservationData(data)
4. AvailabilityChecker.checkAvailability(vehicleId, dates)
5. ConflictDetector.detectDoubleBooking(data)
6. If available:
   - Create reservation record
   - ApprovalWorkflowController.initiateApproval(reservationId)
   - ApprovalChain.getNextApprover(level=1) → Returns "HOD"
   - NotificationController.sendNotification(hodId, message)
   - NotificationController.sendEmail(hodEmail, subject, body)
7. Return reservation object to UI
```

### **Use Case 3: Approve Reservation**
```
1. HOD clicks "Approve" button
2. ApprovalWorkflowController.processApproval(reservationId, hodId, "approve")
3. Validate HOD can approve at this level
4. Update reservation status to "hod_approved"
5. ApprovalChain.getNextApprover(level=2) → Returns "Dean"
6. ApprovalWorkflowController.forwardToNextApprover(reservationId)
7. NotificationController.sendNotification(deanId, message)
8. NotificationController.sendEmail(deanEmail, subject, body)
9. Create approval record
10. Return success to UI
```

### **Use Case 4: Generate Report**
```
1. Admin selects report type and date range
2. ReportController.generateReport(type, dateRange, filters)
3. DataAggregator.aggregateUsageData(dateRange)
4. ReservationController.getReservationsByDateRange(dateRange)
5. VehicleController.getVehicleUtilization(dateRange)
6. DataAggregator.calculateStatistics(data)
7. ReportGenerator.createUsageReport(aggregatedData)
8. Format report with charts and tables
9. ReportController.exportToPDF(reportId)
10. Return PDF file to UI for download
```

### **Use Case 5: Schedule Maintenance**
```
1. Admin schedules maintenance
2. MaintenanceController.scheduleMaintenance(vehicleId, date, type)
3. VehicleController.updateVehicleStatus(vehicleId, "maintenance")
4. Create maintenance record
5. MaintenanceScheduler.calculateNextServiceDate(vehicleId)
6. NotificationController.sendNotification(adminId, message)
7. If vehicle has active reservations:
   - ReservationController.getActiveReservations(vehicleId)
   - NotificationController.sendEmail(users, "Reservation affected")
8. Return maintenance object to UI
```

---

## 📈 CONTROLLER SUMMARY

| Controller | Primary Responsibility | Used By | Uses |
|------------|----------------------|---------|------|
| AuthenticationController | Login/logout | Login UI | SessionManager, UserController |
| UserController | User CRUD | All dashboards | RoleManager, ValidationController |
| VehicleController | Vehicle management | Admin, SAR, Registrar | AvailabilityChecker |
| DriverController | Driver management | Admin, SAR, Registrar | ValidationController |
| ReservationController | Reservation CRUD | Lecturer, All approvers | ApprovalWorkflowController, AvailabilityChecker |
| ApprovalWorkflowController | Approval process | All approvers | ApprovalChain, NotificationController |
| MaintenanceController | Maintenance ops | Admin, SAR | MaintenanceScheduler, VehicleController |
| NotificationController | All notifications | All controllers | EmailService, SMSService |
| ReportController | Report generation | Admin, HOD, Dean, Registrar | ReportGenerator, DataAggregator |
| DashboardController | Dashboard display | All roles | Multiple controllers for data |

---

## 🎯 IMPLEMENTATION NOTES

### **Best Practices:**
1. **Single Responsibility** - Each controller has one clear purpose
2. **Dependency Injection** - Controllers receive dependencies, don't create them
3. **Error Handling** - All methods return status or throw specific exceptions
4. **Logging** - All critical operations logged for audit trail
5. **Transaction Management** - Database operations wrapped in transactions
6. **Caching** - Frequently accessed data cached for performance

### **Error Handling Pattern:**
```java
try {
    // Controller logic
    result = performOperation();
    return { success: true, data: result };
} catch (ValidationException e) {
    return { success: false, error: e.message, code: 400 };
} catch (UnauthorizedException e) {
    return { success: false, error: "Unauthorized", code: 401 };
} catch (NotFoundException e) {
    return { success: false, error: "Not found", code: 404 };
} catch (Exception e) {
    logError(e);
    return { success: false, error: "Internal error", code: 500 };
}
```

### **Transaction Example:**
```java
public boolean createReservation(ReservationData data) {
    Transaction tx = beginTransaction();
    try {
        // Create reservation
        Reservation reservation = reservationRepository.create(data);
        
        // Initiate approval
        approvalWorkflow.initiateApproval(reservation.id);
        
        // Send notifications
        notificationController.sendNotification(hodId, message);
        
        tx.commit();
        return true;
    } catch (Exception e) {
        tx.rollback();
        throw e;
    }
}
```

---

**Document Complete**

*All control classes documented with attributes, methods, business rules, and interaction flows.*

**Files Created:**
1. `control-class-diagram.puml` - Portrait version
2. `control-class-diagram-landscape.puml` - Landscape version
3. This documentation

**Date:** October 18, 2025  
**Version:** 1.0
