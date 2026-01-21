# 🎯 Complete Interface & Class Specification
**Vehicle Management System - University of Kelaniya**  
**Date:** October 18, 2025  
**Purpose:** Comprehensive listing of all attributes and methods

---

## 📋 TABLE OF CONTENTS
1. [Core Interfaces](#core-interfaces)
2. [Management Interfaces](#management-interfaces)
3. [Workflow Interfaces](#workflow-interfaces)
4. [User Hierarchy](#user-hierarchy)
5. [Domain Model](#domain-model)
6. [Complete UML Code](#complete-uml-code)

---

## 🔷 CORE INTERFACES

### **1. IAuthenticatable**
**Purpose:** Handles user authentication and session management

**Methods:**
```java
+ login(email: String, password: String): Boolean
+ logout(userId: String): Boolean
+ validateSession(sessionToken: String): Boolean
+ refreshToken(oldToken: String): String
+ isAuthenticated(userId: String): Boolean
```

**Usage:**
- Implemented by the User abstract class
- All role classes inherit authentication through User
- Manages login/logout functionality
- Validates user sessions

---

### **2. IDashboardView**
**Purpose:** Manages dashboard interface and data display

**Methods:**
```java
+ loadDashboard(userId: String): Dashboard
+ displayStats(userId: String, dateRange: DateRange): Statistics
+ refreshData(): void
+ getDashboardWidgets(role: String): Widget[]
+ updateDashboardPreferences(userId: String, prefs: Preferences): Boolean
```

**Usage:**
- Implemented by all role classes (Admin, Lecturer, HOD, Dean, SAR, Registrar)
- Provides role-specific dashboard views
- Displays relevant statistics and information

---

## 🔶 MANAGEMENT INTERFACES

### **3. IVehicleManageable**
**Purpose:** Handles vehicle management operations

**Methods:**
```java
+ addVehicle(vehicle: Vehicle): Boolean
+ updateVehicle(vehicleId: String, details: VehicleDetails): Boolean
+ deleteVehicle(vehicleId: String): Boolean
+ getVehicleList(filters: VehicleFilter): Vehicle[]
+ getVehicleById(vehicleId: String): Vehicle
+ updateVehicleStatus(vehicleId: String, status: String): Boolean
+ assignVehicleToReservation(vehicleId: String, reservationId: String): Boolean
+ getAvailableVehicles(date: Date, time: Time): Vehicle[]
+ searchVehicles(criteria: SearchCriteria): Vehicle[]
```

**Implemented By:**
- Admin (full access)
- SAR (management access)
- Registrar (management access)

---

### **4. IDriverManageable**
**Purpose:** Manages driver information and assignments

**Methods:**
```java
+ addDriver(driver: Driver): Boolean
+ updateDriver(driverId: String, details: DriverDetails): Boolean
+ deleteDriver(driverId: String): Boolean
+ getDriverList(filters: DriverFilter): Driver[]
+ getDriverById(driverId: String): Driver
+ assignDriverToVehicle(driverId: String, vehicleId: String): Boolean
+ getDriverAvailability(driverId: String, date: Date): Boolean
+ updateDriverLicense(driverId: String, license: License): Boolean
+ getDriverPerformance(driverId: String): Performance
```

**Implemented By:**
- Admin (full access)
- SAR (management access)
- Registrar (management access)

---

### **5. IReservationManageable**
**Purpose:** Handles vehicle reservation operations

**Methods:**
```java
+ createReservation(reservation: Reservation): Boolean
+ updateReservation(reservationId: String, details: ReservationDetails): Boolean
+ cancelReservation(reservationId: String, reason: String): Boolean
+ getReservationById(reservationId: String): Reservation
+ getReservationHistory(userId: String, dateRange: DateRange): Reservation[]
+ getUpcomingReservations(userId: String): Reservation[]
+ checkAvailability(date: Date, time: Time, vehicleType: String): Boolean
+ rescheduleReservation(reservationId: String, newDate: Date, newTime: Time): Boolean
+ getReservationStatus(reservationId: String): String
```

**Implemented By:**
- Lecturer (create and manage own reservations)

---

## 🔵 WORKFLOW INTERFACES

### **6. IApprovable**
**Purpose:** Manages multi-level approval workflow

**Methods:**
```java
+ approveRequest(reservationId: String, approverId: String, comments: String): Boolean
+ rejectRequest(reservationId: String, approverId: String, reason: String): Boolean
+ viewPendingApprovals(approverId: String): Reservation[]
+ forwardToNextApprover(reservationId: String, nextLevel: String): Boolean
+ getApprovalHistory(reservationId: String): Approval[]
+ delegateApproval(fromUserId: String, toUserId: String): Boolean
+ bulkApprove(reservationIds: String[], approverId: String): Boolean
+ getApprovalChainStatus(reservationId: String): ApprovalChain
```

**Implemented By:**
- HOD (Level 1 approval)
- Dean (Level 2 approval)
- SAR (Level 3 approval)
- Registrar (Final approval)

**Approval Chain:**
```
Lecturer → HOD → Dean → SAR → Registrar
```

---

### **7. IMaintenanceManageable**
**Purpose:** Handles vehicle maintenance scheduling and tracking

**Methods:**
```java
+ scheduleService(vehicleId: String, date: Date, type: String): Boolean
+ updateMaintenanceStatus(maintenanceId: String, status: String): Boolean
+ getMaintenanceHistory(vehicleId: String): Maintenance[]
+ getUpcomingMaintenance(dateRange: DateRange): Maintenance[]
+ completeMaintenance(maintenanceId: String, cost: Double, notes: String): Boolean
+ createMaintenanceAlert(vehicleId: String, alertType: String): Boolean
+ getMileageBasedAlerts(): Alert[]
+ scheduleRecurringMaintenance(vehicleId: String, schedule: Schedule): Boolean
```

**Implemented By:**
- Admin (full maintenance management)

---

### **8. IReportable**
**Purpose:** Generates reports and analytics

**Methods:**
```java
+ generateReport(type: String, dateRange: DateRange, filters: ReportFilter): Report
+ getUsageStatistics(period: String): Statistics
+ exportReportToPDF(reportId: String): File
+ exportReportToExcel(reportId: String): File
+ getVehicleUtilizationReport(vehicleId: String): Report
+ getDepartmentUsageReport(department: String): Report
+ getCostAnalysisReport(dateRange: DateRange): Report
+ getCustomReport(parameters: ReportParameters): Report
+ scheduleAutomaticReport(reportConfig: ReportConfig): Boolean
```

**Implemented By:**
- Admin (all reports)
- HOD (department reports)
- Dean (faculty reports)
- Registrar (university-wide reports)

---

### **9. INotifiable**
**Purpose:** Manages notification system (email, SMS, in-app)

**Methods:**
```java
+ sendNotification(userId: String, message: String, type: String): Boolean
+ sendEmail(email: String, subject: String, body: String, attachments: File[]): Boolean
+ sendSMS(phoneNumber: String, message: String): Boolean
+ sendBulkNotification(userIds: String[], message: String): Boolean
+ createNotificationTemplate(template: NotificationTemplate): Boolean
+ scheduleNotification(notification: Notification, scheduledTime: DateTime): Boolean
+ getNotificationHistory(userId: String): Notification[]
+ markNotificationAsRead(notificationId: String): Boolean
```

**Implemented By:**
- Admin (send notifications to any user)

---

### **10. IUserManageable**
**Purpose:** Manages user accounts and roles

**Methods:**
```java
+ createUser(user: User): Boolean
+ updateUser(userId: String, details: UserDetails): Boolean
+ deleteUser(userId: String): Boolean
+ getUserList(filters: UserFilter): User[]
+ updateUserRole(userId: String, newRole: String): Boolean
+ activateUser(userId: String): Boolean
+ deactivateUser(userId: String): Boolean
+ resetUserPassword(userId: String): String
+ assignPermissions(userId: String, permissions: Permission[]): Boolean
```

**Implemented By:**
- Admin (complete user management)

---

## 👥 USER HIERARCHY

### **User (Abstract Base Class)**
**Purpose:** Base class for all user roles with common functionality

**Attributes:**
```java
# userId: String                    // Protected: Unique user identifier
# email: String                     // Protected: User email address
# role: String                      // Protected: User role (admin, lecturer, etc.)
```

**Methods:**
```java
+ getProfile(): UserProfile                              // Get user profile information
+ updateProfile(data: ProfileData): Boolean              // Update user profile
+ changePassword(oldPassword: String, newPassword: String): Boolean  // Change password
+ getNotifications(): Notification[]                     // Get user notifications
+ updateEmail(newEmail: String): Boolean                 // Update email address
```

**Implements:**
- IAuthenticatable (authentication inherited by all roles)

**Purpose in Design:**
- Provides common functionality for all user types
- Implements authentication once (DRY principle)
- Allows polymorphism for user operations

---

### **1. Admin Class**
**Purpose:** System administrator with full access

**Attributes:**
```java
- adminId: String                  // Private: Admin-specific identifier
- accessLevel: String              // Private: Access level (super, standard)
- lastLoginIP: String              // Private: Last login IP address
```

**Methods:**
```java
+ manageSystem(): void                                   // System management operations
+ viewAuditLogs(dateRange: DateRange): Log[]            // View system audit logs
+ configureSystem(settings: SystemSettings): Boolean     // Configure system settings
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IVehicleManageable
- IDriverManageable
- IMaintenanceManageable
- IReportable
- INotifiable
- IUserManageable

**Access Level:** Full system access

---

### **2. Lecturer Class**
**Purpose:** Faculty member who requests vehicles

**Attributes:**
```java
- lecturerId: String               // Private: Lecturer identifier
- department: String               // Private: Department name
- employeeId: String               // Private: University employee ID
```

**Methods:**
```java
+ requestVehicle(reservation: Reservation): Boolean      // Request vehicle reservation
+ viewMyReservations(): Reservation[]                    // View own reservations
+ cancelMyReservation(reservationId: String): Boolean    // Cancel own reservation
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IReservationManageable

**Access Level:** Create and manage own reservations

---

### **3. HOD (Head of Department) Class**
**Purpose:** Department head with approval authority

**Attributes:**
```java
- hodId: String                    // Private: HOD identifier
- department: String               // Private: Department name
- approvalLevel: Integer           // Private: Approval level (1)
```

**Methods:**
```java
+ approveRequests(): void                                // Approve department requests
+ viewDepartmentReservations(): Reservation[]           // View department reservations
+ generateDepartmentReport(): Report                     // Generate department report
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IApprovable (Level 1)
- IReportable

**Access Level:** Approve requests from own department

---

### **4. Dean Class**
**Purpose:** Faculty dean with higher approval authority

**Attributes:**
```java
- deanId: String                   // Private: Dean identifier
- faculty: String                  // Private: Faculty name
- approvalLevel: Integer           // Private: Approval level (2)
```

**Methods:**
```java
+ reviewApprovals(): void                                // Review and approve requests
+ viewFacultyReservations(): Reservation[]              // View faculty reservations
+ generateFacultyReport(): Report                        // Generate faculty report
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IApprovable (Level 2)
- IReportable

**Access Level:** Approve requests from entire faculty

---

### **5. SAR (Senior Assistant Registrar) Class**
**Purpose:** Vehicle fleet manager with operational control

**Attributes:**
```java
- sarId: String                    // Private: SAR identifier
- office: String                   // Private: Office location
- responsibilities: String         // Private: Area of responsibility
```

**Methods:**
```java
+ manageVehicles(): void                                 // Manage vehicle fleet
+ assignVehicles(reservationId: String, vehicleId: String): Boolean  // Assign vehicles
+ reviewMaintenanceSchedule(): Maintenance[]            // Review maintenance
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IVehicleManageable
- IDriverManageable
- IApprovable (Level 3)

**Access Level:** Manage vehicles, drivers, and approve reservations

---

### **6. Registrar Class**
**Purpose:** Final approval authority and oversight

**Attributes:**
```java
- registrarId: String              // Private: Registrar identifier
- office: String                   // Private: Office location
- approvalLevel: Integer           // Private: Approval level (4 - final)
```

**Methods:**
```java
+ finalizeApproval(): void                               // Final approval of requests
+ overseeOperations(): void                              // Oversee all operations
+ generateUniversityReport(): Report                     // Generate university-wide report
```

**Inherits From:** User

**Implements:**
- IDashboardView
- IVehicleManageable
- IDriverManageable
- IApprovable (Level 4 - Final)
- IReportable

**Access Level:** Final approval and university-wide oversight

---

## 📦 DOMAIN MODEL

### **1. Vehicle Class**
**Purpose:** Represents a vehicle in the system

**Attributes:**
```java
- vehicleId: String                // Private: Unique vehicle identifier
- registrationNumber: String       // Private: Vehicle registration number
- status: String                   // Private: Current status (available, in_use, maintenance)
- vehicleType: String              // Private: Type (car, van, bus, etc.)
- make: String                     // Private: Vehicle manufacturer
- model: String                    // Private: Vehicle model
- year: Integer                    // Private: Year of manufacture
- seatCapacity: Integer            // Private: Number of seats
- fuelType: String                 // Private: Fuel type (petrol, diesel, electric)
- currentMileage: Integer          // Private: Current mileage
- imageUrl: String                 // Private: Vehicle image URL
```

**Methods:**
```java
+ updateStatus(newStatus: String): Boolean               // Update vehicle status
+ getAvailability(date: Date, time: Time): Boolean       // Check availability
+ assignToReservation(reservationId: String): Boolean    // Assign to reservation
+ recordMileage(mileage: Integer): Boolean               // Record mileage
+ scheduleMaintenance(date: Date): Boolean               // Schedule maintenance
```

**Relationships:**
- Managed by: IVehicleManageable
- Used in: Reservation

---

### **2. Reservation Class**
**Purpose:** Represents a vehicle reservation request

**Attributes:**
```java
- reservationId: String            // Private: Unique reservation identifier
- userId: String                   // Private: User who created reservation
- vehicleId: String                // Private: Assigned vehicle
- departureDate: Date              // Private: Departure date
- departureTime: Time              // Private: Departure time
- returnDate: Date                 // Private: Expected return date
- returnTime: Time                 // Private: Expected return time
- destination: String              // Private: Travel destination
- purpose: String                  // Private: Purpose of travel
- passengerCount: Integer          // Private: Number of passengers
- expectedDistance: Integer        // Private: Expected distance in km
- actualDistance: Integer          // Private: Actual distance traveled
- status: String                   // Private: Current status (pending, approved, rejected, etc.)
- rejectionReason: String          // Private: Reason if rejected
```

**Methods:**
```java
+ approve(approverId: String, level: String): Boolean    // Approve reservation
+ reject(approverId: String, reason: String): Boolean    // Reject reservation
+ cancel(reason: String): Boolean                         // Cancel reservation
+ assignVehicle(vehicleId: String): Boolean              // Assign vehicle
+ updateStatus(newStatus: String): Boolean               // Update status
+ getApprovalChain(): Approval[]                         // Get approval history
```

**Relationships:**
- Created by: IReservationManageable
- Approved through: IApprovable
- Uses: Vehicle

---

### **3. Maintenance Class**
**Purpose:** Represents a maintenance record for vehicles

**Attributes:**
```java
- maintenanceId: String            // Private: Unique maintenance identifier
- vehicleId: String                // Private: Vehicle being maintained
- scheduledDate: Date              // Private: Scheduled maintenance date
- completedDate: Date              // Private: Actual completion date
- maintenanceType: String          // Private: Type (routine, repair, inspection)
- description: String              // Private: Description of work
- cost: Double                     // Private: Cost of maintenance
- serviceProvider: String          // Private: Service provider name
- status: String                   // Private: Status (scheduled, in_progress, completed)
- mileageAtService: Integer        // Private: Vehicle mileage at service
```

**Methods:**
```java
+ schedule(date: Date, type: String): Boolean            // Schedule maintenance
+ complete(cost: Double, notes: String): Boolean         // Mark as completed
+ updateStatus(newStatus: String): Boolean               // Update status
+ addNotes(notes: String): Boolean                       // Add notes
+ calculateNextService(): Date                           // Calculate next service date
```

**Relationships:**
- Tracked by: IMaintenanceManageable
- Associated with: Vehicle

---

### **4. Driver Class (Domain Entity)**
**Purpose:** Represents a driver in the system

**Attributes:**
```java
- driverId: String                 // Private: Unique driver identifier
- name: String                     // Private: Driver full name
- licenseNumber: String            // Private: Driver's license number
- licenseExpiry: Date              // Private: License expiry date
- phoneNumber: String              // Private: Contact number
- email: String                    // Private: Email address
- status: String                   // Private: Status (active, inactive, on_leave)
- assignedVehicle: String          // Private: Currently assigned vehicle
```

**Methods:**
```java
+ assignToVehicle(vehicleId: String): Boolean            // Assign to vehicle
+ updateLicenseInfo(license: License): Boolean           // Update license
+ checkAvailability(date: Date): Boolean                 // Check availability
```

**Relationships:**
- Managed by: IDriverManageable

---

### **5. Notification Class (Domain Entity)**
**Purpose:** Represents a notification in the system

**Attributes:**
```java
- notificationId: String           // Private: Unique notification identifier
- userId: String                   // Private: Target user
- title: String                    // Private: Notification title
- message: String                  // Private: Notification message
- type: String                     // Private: Type (approval, reminder, alert)
- relatedId: String                // Private: Related entity ID
- isRead: Boolean                  // Private: Read status
- createdAt: DateTime              // Private: Creation timestamp
```

**Methods:**
```java
+ markAsRead(): Boolean                                  // Mark as read
+ send(): Boolean                                        // Send notification
+ delete(): Boolean                                      // Delete notification
```

**Relationships:**
- Sent by: INotifiable

---

### **6. Report Class (Domain Entity)**
**Purpose:** Represents a generated report

**Attributes:**
```java
- reportId: String                 // Private: Unique report identifier
- reportType: String               // Private: Type of report
- generatedDate: Date              // Private: Generation date
- generatedBy: String              // Private: User who generated
- parameters: ReportParameters     // Private: Report parameters
- fileUrl: String                  // Private: Generated file URL
```

**Methods:**
```java
+ generate(parameters: ReportParameters): Boolean        // Generate report
+ export(format: String): File                           // Export in format
+ schedule(frequency: String): Boolean                   // Schedule recurring
```

**Relationships:**
- Generated by: IReportable

---

## 🔗 RELATIONSHIPS SUMMARY

### **Inheritance (Generalization)**
```
User (abstract)
  ↑ extends
  ├── Admin
  ├── Lecturer
  ├── HOD
  ├── Dean
  ├── SAR
  └── Registrar
```

### **Interface Implementation**
```
IAuthenticatable
  ← implemented by User (inherited by all roles)

IDashboardView
  ← implemented by Admin, Lecturer, HOD, Dean, SAR, Registrar

IVehicleManageable
  ← implemented by Admin, SAR, Registrar

IDriverManageable
  ← implemented by Admin, SAR, Registrar

IReservationManageable
  ← implemented by Lecturer

IApprovable
  ← implemented by HOD (Level 1), Dean (Level 2), SAR (Level 3), Registrar (Level 4)

IMaintenanceManageable
  ← implemented by Admin

IReportable
  ← implemented by Admin, HOD, Dean, Registrar

INotifiable
  ← implemented by Admin

IUserManageable
  ← implemented by Admin
```

### **Association**
```
Vehicle → IVehicleManageable (managed by)
Reservation → IReservationManageable (created by)
Reservation → Vehicle (uses)
Reservation → User (created by)
Maintenance → IMaintenanceManageable (tracked by)
Maintenance → Vehicle (associated with)
Driver → IDriverManageable (managed by)
Notification → INotifiable (sent by)
Report → IReportable (generated by)
```

---

## 📊 COMPLETE UML CODE

```plantuml
@startuml Vehicle_Management_System_Complete_Diagram

' Configuration
skinparam dpi 150
skinparam pageMargin 15
skinparam padding 5
skinparam nodesep 80
skinparam ranksep 100
skinparam shadowing true
skinparam roundcorner 8

title University of Kelaniya - Vehicle Management System\nComplete Interface & Class Diagram

' Styling
skinparam defaultFontSize 10
skinparam classFontSize 11
skinparam classAttributeFontSize 9
skinparam arrowThickness 1.5

skinparam class {
    BackgroundColor<<interface>> #E8F4F8
    BorderColor<<interface>> #1976D2
    BorderThickness<<interface>> 2
    BackgroundColor<<abstract>> #FFE4B5
    BorderColor<<abstract>> #FF8C00
    BorderThickness<<abstract>> 2
    BackgroundColor #FFF8DC
    BorderColor #F57C00
    BorderThickness 2
    FontStyle bold
    ArrowColor #333333
}

' ==================== INTERFACES ====================

package "Core Interfaces" {
    interface IAuthenticatable <<interface>> {
        + login(email, password): Boolean
        + logout(userId): Boolean
        + validateSession(token): Boolean
        + refreshToken(oldToken): String
        + isAuthenticated(userId): Boolean
    }

    interface IDashboardView <<interface>> {
        + loadDashboard(userId): Dashboard
        + displayStats(userId, dateRange): Statistics
        + refreshData(): void
        + getDashboardWidgets(role): Widget[]
        + updateDashboardPreferences(userId, prefs): Boolean
    }
}

package "Management Interfaces" {
    interface IVehicleManageable <<interface>> {
        + addVehicle(vehicle): Boolean
        + updateVehicle(vehicleId, details): Boolean
        + deleteVehicle(vehicleId): Boolean
        + getVehicleList(filters): Vehicle[]
        + getVehicleById(vehicleId): Vehicle
        + updateVehicleStatus(vehicleId, status): Boolean
        + getAvailableVehicles(date, time): Vehicle[]
    }

    interface IDriverManageable <<interface>> {
        + addDriver(driver): Boolean
        + updateDriver(driverId, details): Boolean
        + deleteDriver(driverId): Boolean
        + getDriverList(filters): Driver[]
        + assignDriverToVehicle(driverId, vehicleId): Boolean
        + getDriverAvailability(driverId, date): Boolean
    }

    interface IReservationManageable <<interface>> {
        + createReservation(reservation): Boolean
        + updateReservation(reservationId, details): Boolean
        + cancelReservation(reservationId, reason): Boolean
        + getReservationHistory(userId, dateRange): Reservation[]
        + checkAvailability(date, time, type): Boolean
        + rescheduleReservation(reservationId, newDate): Boolean
    }
}

package "Workflow Interfaces" {
    interface IApprovable <<interface>> {
        + approveRequest(reservationId, approverId, comments): Boolean
        + rejectRequest(reservationId, approverId, reason): Boolean
        + viewPendingApprovals(approverId): Reservation[]
        + forwardToNextApprover(reservationId, nextLevel): Boolean
        + getApprovalHistory(reservationId): Approval[]
    }

    interface IMaintenanceManageable <<interface>> {
        + scheduleService(vehicleId, date, type): Boolean
        + updateMaintenanceStatus(maintenanceId, status): Boolean
        + getMaintenanceHistory(vehicleId): Maintenance[]
        + completeMaintenance(maintenanceId, cost, notes): Boolean
        + getMileageBasedAlerts(): Alert[]
    }

    interface IReportable <<interface>> {
        + generateReport(type, dateRange, filters): Report
        + getUsageStatistics(period): Statistics
        + exportReportToPDF(reportId): File
        + getVehicleUtilizationReport(vehicleId): Report
        + getDepartmentUsageReport(department): Report
    }

    interface INotifiable <<interface>> {
        + sendNotification(userId, message, type): Boolean
        + sendEmail(email, subject, body, attachments): Boolean
        + sendSMS(phone, message): Boolean
        + sendBulkNotification(userIds, message): Boolean
        + scheduleNotification(notification, time): Boolean
    }

    interface IUserManageable <<interface>> {
        + createUser(user): Boolean
        + updateUser(userId, details): Boolean
        + deleteUser(userId): Boolean
        + updateUserRole(userId, newRole): Boolean
        + activateUser(userId): Boolean
        + deactivateUser(userId): Boolean
    }
}

' ==================== USER HIERARCHY ====================

package "User Hierarchy" {
    abstract class User <<abstract>> {
        # userId: String
        # email: String
        # role: String
        + getProfile(): UserProfile
        + updateProfile(data): Boolean
        + changePassword(oldPass, newPass): Boolean
        + getNotifications(): Notification[]
        + updateEmail(newEmail): Boolean
    }

    class Admin {
        - adminId: String
        - accessLevel: String
        - lastLoginIP: String
        + manageSystem(): void
        + viewAuditLogs(dateRange): Log[]
        + configureSystem(settings): Boolean
    }

    class Lecturer {
        - lecturerId: String
        - department: String
        - employeeId: String
        + requestVehicle(reservation): Boolean
        + viewMyReservations(): Reservation[]
        + cancelMyReservation(reservationId): Boolean
    }

    class HOD {
        - hodId: String
        - department: String
        - approvalLevel: Integer
        + approveRequests(): void
        + viewDepartmentReservations(): Reservation[]
        + generateDepartmentReport(): Report
    }

    class Dean {
        - deanId: String
        - faculty: String
        - approvalLevel: Integer
        + reviewApprovals(): void
        + viewFacultyReservations(): Reservation[]
        + generateFacultyReport(): Report
    }

    class SAR {
        - sarId: String
        - office: String
        - responsibilities: String
        + manageVehicles(): void
        + assignVehicles(reservationId, vehicleId): Boolean
        + reviewMaintenanceSchedule(): Maintenance[]
    }

    class Registrar {
        - registrarId: String
        - office: String
        - approvalLevel: Integer
        + finalizeApproval(): void
        + overseeOperations(): void
        + generateUniversityReport(): Report
    }

    ' Inheritance
    Admin -up-|> User
    Lecturer -up-|> User
    HOD -up-|> User
    Dean -up-|> User
    SAR -up-|> User
    Registrar -up-|> User
}

' ==================== DOMAIN MODEL ====================

package "Domain Model" {
    class Vehicle {
        - vehicleId: String
        - registrationNumber: String
        - status: String
        - vehicleType: String
        - seatCapacity: Integer
        - currentMileage: Integer
        + updateStatus(newStatus): Boolean
        + getAvailability(date, time): Boolean
        + assignToReservation(reservationId): Boolean
    }

    class Reservation {
        - reservationId: String
        - userId: String
        - vehicleId: String
        - departureDate: Date
        - destination: String
        - status: String
        + approve(approverId, level): Boolean
        + reject(approverId, reason): Boolean
        + cancel(reason): Boolean
    }

    class Maintenance {
        - maintenanceId: String
        - vehicleId: String
        - scheduledDate: Date
        - cost: Double
        - status: String
        + schedule(date, type): Boolean
        + complete(cost, notes): Boolean
        + updateStatus(newStatus): Boolean
    }

    class Driver {
        - driverId: String
        - name: String
        - licenseNumber: String
        - licenseExpiry: Date
        - status: String
        + assignToVehicle(vehicleId): Boolean
        + updateLicenseInfo(license): Boolean
        + checkAvailability(date): Boolean
    }

    class Notification {
        - notificationId: String
        - userId: String
        - message: String
        - type: String
        - isRead: Boolean
        + markAsRead(): Boolean
        + send(): Boolean
        + delete(): Boolean
    }

    class Report {
        - reportId: String
        - reportType: String
        - generatedDate: Date
        - generatedBy: String
        + generate(parameters): Boolean
        + export(format): File
        + schedule(frequency): Boolean
    }
}

' ==================== RELATIONSHIPS ====================

' User implements authentication
User .up.|> IAuthenticatable

' Admin implementations
Admin .left.|> IDashboardView
Admin .up.|> IVehicleManageable
Admin .up.|> IDriverManageable
Admin .up.|> IMaintenanceManageable
Admin .up.|> IReportable
Admin .up.|> INotifiable
Admin .up.|> IUserManageable

' Lecturer implementations
Lecturer .left.|> IDashboardView
Lecturer .up.|> IReservationManageable

' HOD implementations
HOD .left.|> IDashboardView
HOD .right.|> IApprovable
HOD .up.|> IReportable

' Dean implementations
Dean .left.|> IDashboardView
Dean .right.|> IApprovable
Dean .up.|> IReportable

' SAR implementations
SAR .left.|> IDashboardView
SAR .right.|> IVehicleManageable
SAR .right.|> IDriverManageable
SAR .up.|> IApprovable

' Registrar implementations
Registrar .left.|> IDashboardView
Registrar .right.|> IVehicleManageable
Registrar .right.|> IDriverManageable
Registrar .up.|> IApprovable
Registrar .left.|> IReportable

' Domain relationships
Vehicle ..> IVehicleManageable : managed by
Reservation ..> IReservationManageable : created by
Reservation --> Vehicle : uses
Maintenance ..> IMaintenanceManageable : tracked by
Maintenance --> Vehicle : for
Driver ..> IDriverManageable : managed by
Notification ..> INotifiable : sent by
Report ..> IReportable : generated by

' Notes
note top of User
  **Base User Class**
  Common functionality for all roles
  Authentication inherited by all
end note

note right of IApprovable
  **Approval Chain:**
  HOD (L1) → Dean (L2) → SAR (L3) → Registrar (L4)
end note

@enduml
```

---

## 📈 IMPLEMENTATION PRIORITY

### **Phase 1: Core (Weeks 1-2)**
1. IAuthenticatable + User class
2. Admin + IUserManageable
3. IDashboardView (basic)

### **Phase 2: Essential Features (Weeks 3-4)**
4. IVehicleManageable + Vehicle
5. IReservationManageable + Reservation + Lecturer
6. IDriverManageable + Driver

### **Phase 3: Workflow (Weeks 5-6)**
7. IApprovable + HOD + Dean + SAR + Registrar
8. IMaintenanceManageable + Maintenance

### **Phase 4: Advanced (Weeks 7-8)**
9. IReportable + Report
10. INotifiable + Notification

---

## 🎯 USAGE EXAMPLES

### **Example 1: User Login**
```java
// User (Lecturer) logs in
User lecturer = new Lecturer();
boolean success = lecturer.login("john@uok.ac.lk", "password123");
if (success) {
    Dashboard dashboard = lecturer.loadDashboard(lecturer.getUserId());
}
```

### **Example 2: Create Reservation**
```java
// Lecturer creates a reservation
Lecturer lecturer = new Lecturer();
Reservation reservation = new Reservation();
reservation.setDestination("Colombo");
reservation.setDepartureDate("2025-10-25");
boolean created = lecturer.createReservation(reservation);
```

### **Example 3: Approval Chain**
```java
// HOD approves
HOD hod = new HOD();
hod.approveRequest(reservationId, hodId, "Approved for official use");

// Automatically forwarded to Dean
Dean dean = new Dean();
dean.approveRequest(reservationId, deanId, "Approved");

// Then to SAR, then to Registrar
```

### **Example 4: Vehicle Management**
```java
// Admin adds a vehicle
Admin admin = new Admin();
Vehicle vehicle = new Vehicle();
vehicle.setRegistrationNumber("WP-1234");
vehicle.setType("Van");
vehicle.setSeatCapacity(12);
admin.addVehicle(vehicle);
```

---

**Document End**

*This comprehensive specification includes all interfaces, classes, attributes, and methods for the Vehicle Management System.*

**Date:** October 18, 2025  
**Version:** 1.0  
**Status:** Complete Specification
