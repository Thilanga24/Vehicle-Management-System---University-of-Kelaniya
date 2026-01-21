# 🚀 Backend Implementation Guide
**Vehicle Management System - University of Kelaniya**  
**Date:** October 17, 2025  
**Purpose:** Step-by-step guide to build the backend from scratch

---

## 📋 TABLE OF CONTENTS
1. [Technology Stack Recommendations](#technology-stack-recommendations)
2. [Project Setup Steps](#project-setup-steps)
3. [Database Design](#database-design)
4. [Backend Architecture](#backend-architecture)
5. [Implementation Phases](#implementation-phases)
6. [API Endpoints Design](#api-endpoints-design)
7. [Security Best Practices](#security-best-practices)
8. [Testing Strategy](#testing-strategy)
9. [Deployment Guide](#deployment-guide)
10. [Learning Resources](#learning-resources)

---

## 🎯 TECHNOLOGY STACK RECOMMENDATIONS

### **Option 1: Node.js Stack (RECOMMENDED for Beginners)** ⭐
**Why:** Fast, JavaScript everywhere, large community, easy to learn

```
Backend Framework: Express.js
Database: MySQL or PostgreSQL
ORM: Sequelize or Prisma
Authentication: JWT (jsonwebtoken) + bcrypt
Email: Nodemailer
SMS: Twilio SDK
File Upload: Multer
PDF Generation: PDFKit or jsPDF
Testing: Jest + Supertest
```

**Pros:**
- ✅ Same language as frontend (JavaScript)
- ✅ Huge npm package ecosystem
- ✅ Fast development
- ✅ Great for real-time features (WebSocket)
- ✅ Lots of tutorials available

**Cons:**
- ⚠️ Single-threaded (but good for I/O operations)
- ⚠️ Callback hell (mitigated with async/await)

---

### **Option 2: PHP Stack (Traditional)** 
**Why:** Shared hosting compatible, mature ecosystem

```
Backend Framework: Laravel
Database: MySQL
ORM: Eloquent (built into Laravel)
Authentication: Laravel Passport/Sanctum
Email: Laravel Mail
SMS: Twilio or SMS API packages
File Upload: Laravel Storage
PDF Generation: TCPDF or DomPDF
Testing: PHPUnit
```

**Pros:**
- ✅ Easy deployment (shared hosting)
- ✅ Laravel is very beginner-friendly
- ✅ Built-in authentication
- ✅ Excellent documentation
- ✅ Good for traditional web apps

**Cons:**
- ⚠️ Different language from frontend
- ⚠️ Slower than Node.js for real-time

---

### **Option 3: Python Stack (For ML/Analytics)**
**Why:** Great if you plan advanced analytics/AI features

```
Backend Framework: Django or FastAPI
Database: PostgreSQL
ORM: Django ORM or SQLAlchemy
Authentication: Django REST Framework + JWT
Email: Django Email
SMS: Twilio SDK
File Upload: Django Storage
PDF Generation: ReportLab
Testing: pytest
```

**Pros:**
- ✅ Clean, readable code
- ✅ Excellent for data science/ML
- ✅ Strong typing support
- ✅ Great for complex logic

**Cons:**
- ⚠️ Slower development than Node.js
- ⚠️ Different language from frontend

---

### **📌 RECOMMENDED CHOICE: Node.js + Express + MySQL**

**Reason:** Best balance of:
- Learning curve (JavaScript you already know)
- Development speed
- Community support
- Integration ease with your HTML frontend

---

## 🛠️ PROJECT SETUP STEPS

### **Step 1: Install Required Software**

#### 1.1 Install Node.js
```bash
# Download from: https://nodejs.org/
# Choose LTS version (v20.x or latest)
# Verify installation:
node --version
npm --version
```

#### 1.2 Install MySQL
```bash
# Option A: XAMPP (Recommended for Windows)
# Download from: https://www.apachefriends.org/

# Option B: MySQL Community Server
# Download from: https://dev.mysql.com/downloads/mysql/

# Option C: Docker (Advanced)
docker pull mysql:8.0
docker run --name vehicle-mysql -e MYSQL_ROOT_PASSWORD=password -p 3306:3306 -d mysql:8.0
```

#### 1.3 Install Git (Version Control)
```bash
# Download from: https://git-scm.com/
git --version
```

#### 1.4 Install VS Code Extensions
- ESLint
- Prettier
- MySQL (for database management)
- REST Client or Thunder Client (API testing)
- GitLens

---

### **Step 2: Create Backend Project Structure**

```
Vehicle-Management-System/
│
├── frontend/                    # Move all your HTML files here
│   ├── login.html
│   ├── signup.html
│   ├── admin-dashboard.html
│   └── ... (all other HTML files)
│
├── backend/                     # NEW - Create this folder
│   ├── src/
│   │   ├── config/             # Configuration files
│   │   │   ├── database.js
│   │   │   ├── email.js
│   │   │   └── jwt.js
│   │   │
│   │   ├── models/             # Database models
│   │   │   ├── User.js
│   │   │   ├── Vehicle.js
│   │   │   ├── Reservation.js
│   │   │   ├── Approval.js
│   │   │   ├── Maintenance.js
│   │   │   └── Notification.js
│   │   │
│   │   ├── controllers/        # Business logic
│   │   │   ├── authController.js
│   │   │   ├── vehicleController.js
│   │   │   ├── reservationController.js
│   │   │   ├── approvalController.js
│   │   │   └── maintenanceController.js
│   │   │
│   │   ├── routes/             # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── vehicleRoutes.js
│   │   │   ├── reservationRoutes.js
│   │   │   └── approvalRoutes.js
│   │   │
│   │   ├── middleware/         # Custom middleware
│   │   │   ├── auth.js         # JWT verification
│   │   │   ├── roleCheck.js    # Role-based access
│   │   │   └── validation.js   # Input validation
│   │   │
│   │   ├── services/           # External services
│   │   │   ├── emailService.js
│   │   │   ├── smsService.js
│   │   │   └── pdfService.js
│   │   │
│   │   ├── utils/              # Helper functions
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   └── validators.js
│   │   │
│   │   └── server.js           # Main entry point
│   │
│   ├── tests/                  # Unit and integration tests
│   │   ├── auth.test.js
│   │   ├── vehicle.test.js
│   │   └── reservation.test.js
│   │
│   ├── .env                    # Environment variables (NEVER commit!)
│   ├── .env.example            # Example env file
│   ├── .gitignore              # Git ignore rules
│   ├── package.json            # Dependencies
│   └── README.md               # Backend documentation
│
└── database/                   # Database scripts
    ├── schema.sql              # Database structure
    ├── seeds.sql               # Sample data
    └── migrations/             # Database migrations
```

---

### **Step 3: Initialize Backend Project**

```bash
# Navigate to your project folder
cd "C:\Users\Thiwa\Desktop\SDP\Vehicle Management System"

# Create backend folder
mkdir backend
cd backend

# Initialize Node.js project
npm init -y

# This creates package.json
```

---

### **Step 4: Install Required Packages**

```bash
# Core packages
npm install express
npm install mysql2          # MySQL driver
npm install sequelize       # ORM (Object-Relational Mapping)
npm install dotenv          # Environment variables
npm install cors            # Cross-Origin Resource Sharing

# Authentication & Security
npm install bcryptjs        # Password hashing
npm install jsonwebtoken    # JWT tokens
npm install express-validator  # Input validation
npm install helmet          # Security headers
npm install express-rate-limit  # Rate limiting

# Email & SMS
npm install nodemailer      # Email service
npm install twilio          # SMS service

# File Upload & Processing
npm install multer          # File upload
npm install pdfkit          # PDF generation

# Development tools
npm install --save-dev nodemon  # Auto-restart server
npm install --save-dev jest     # Testing framework
npm install --save-dev supertest  # HTTP testing
```

**Your package.json will look like:**
```json
{
  "name": "vehicle-management-backend",
  "version": "1.0.0",
  "description": "Backend API for Vehicle Management System",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mysql2": "^3.6.0",
    "sequelize": "^6.35.0",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "express-validator": "^7.0.1",
    "helmet": "^7.1.0",
    "express-rate-limit": "^7.1.5",
    "nodemailer": "^6.9.7",
    "twilio": "^4.20.0",
    "multer": "^1.4.5-lts.1",
    "pdfkit": "^0.13.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.2",
    "jest": "^29.7.0",
    "supertest": "^6.3.3"
  }
}
```

---

## 🗄️ DATABASE DESIGN

### **Step 5: Design Database Schema**

#### Database Name: `vehicle_management_db`

#### **Table 1: users**
```sql
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'lecturer', 'hod', 'dean', 'sar', 'registrar') NOT NULL,
    employee_id VARCHAR(50) UNIQUE,
    department VARCHAR(100),
    faculty VARCHAR(100),
    office VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_employee_id (employee_id)
);
```

#### **Table 2: vehicles**
```sql
CREATE TABLE vehicles (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    registration_number VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type ENUM('car', 'van', 'bus', 'suv', 'truck') NOT NULL,
    make VARCHAR(100),
    model VARCHAR(100),
    year INT,
    seat_capacity INT NOT NULL,
    fuel_type ENUM('petrol', 'diesel', 'electric', 'hybrid'),
    current_mileage INT DEFAULT 0,
    status ENUM('available', 'in_use', 'maintenance', 'retired') DEFAULT 'available',
    vehicle_image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_registration (registration_number),
    INDEX idx_status (status)
);
```

#### **Table 3: reservations**
```sql
CREATE TABLE reservations (
    reservation_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    vehicle_id INT,
    departure_date DATE NOT NULL,
    departure_time TIME NOT NULL,
    return_date DATE,
    return_time TIME,
    destination VARCHAR(255) NOT NULL,
    purpose TEXT NOT NULL,
    passenger_count INT NOT NULL,
    expected_distance INT,
    actual_distance INT,
    status ENUM('pending', 'hod_approved', 'dean_approved', 'sar_approved', 
                'registrar_approved', 'completed', 'rejected', 'cancelled') DEFAULT 'pending',
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(vehicle_id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_vehicle (vehicle_id),
    INDEX idx_status (status),
    INDEX idx_date (departure_date)
);
```

#### **Table 4: approvals**
```sql
CREATE TABLE approvals (
    approval_id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT NOT NULL,
    approver_id INT NOT NULL,
    approver_role ENUM('hod', 'dean', 'sar', 'registrar') NOT NULL,
    approval_level INT NOT NULL, -- 1=HOD, 2=Dean, 3=SAR, 4=Registrar
    action ENUM('approved', 'rejected') NOT NULL,
    comments TEXT,
    approved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE,
    FOREIGN KEY (approver_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_reservation (reservation_id),
    INDEX idx_approver (approver_id)
);
```

#### **Table 5: maintenance**
```sql
CREATE TABLE maintenance (
    maintenance_id INT PRIMARY KEY AUTO_INCREMENT,
    vehicle_id INT NOT NULL,
    maintenance_type ENUM('routine', 'repair', 'inspection', 'emergency') NOT NULL,
    description TEXT NOT NULL,
    scheduled_date DATE NOT NULL,
    completed_date DATE,
    cost DECIMAL(10, 2),
    service_provider VARCHAR(200),
    status ENUM('scheduled', 'in_progress', 'completed', 'cancelled') DEFAULT 'scheduled',
    mileage_at_service INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(vehicle_id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL,
    INDEX idx_vehicle (vehicle_id),
    INDEX idx_status (status),
    INDEX idx_scheduled_date (scheduled_date)
);
```

#### **Table 6: notifications**
```sql
CREATE TABLE notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    notification_type ENUM('approval', 'rejection', 'reminder', 'maintenance', 'general') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    related_id INT, -- reservation_id, maintenance_id, etc.
    related_type VARCHAR(50), -- 'reservation', 'maintenance', etc.
    is_read BOOLEAN DEFAULT FALSE,
    is_sent_email BOOLEAN DEFAULT FALSE,
    is_sent_sms BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_read (is_read),
    INDEX idx_created (created_at)
);
```

#### **Table 7: sessions** (Optional - for session management)
```sql
CREATE TABLE sessions (
    session_id VARCHAR(255) PRIMARY KEY,
    user_id INT NOT NULL,
    token TEXT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_expires (expires_at)
);
```

#### **Table 8: password_resets**
```sql
CREATE TABLE password_resets (
    reset_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_token (token),
    INDEX idx_user (user_id)
);
```

---

## 🏗️ BACKEND ARCHITECTURE

### **Architecture Pattern: MVC (Model-View-Controller)**

```
Client (HTML) 
    ↓ HTTP Request
Express Router
    ↓ Route to Controller
Controller (Business Logic)
    ↓ Uses
Model (Database Operations)
    ↓ Query
MySQL Database
    ↓ Result
Controller (Process Data)
    ↓ JSON Response
Client (JavaScript processes response)
```

---

## 📝 IMPLEMENTATION PHASES

### **PHASE 1: Setup & Authentication (Week 1-2)**

#### Goals:
- [ ] Set up Express server
- [ ] Connect to MySQL database
- [ ] Implement user registration
- [ ] Implement login with JWT
- [ ] Password hashing with bcrypt
- [ ] Basic middleware (auth, error handling)

#### What to Build:
1. **Basic Server Setup**
   - Create `backend/src/server.js`
   - Set up Express with middleware (CORS, JSON parser, helmet)
   - Create `.env` file for environment variables
   - Test server runs on `http://localhost:5000`

2. **Database Connection**
   - Configure Sequelize
   - Test database connection
   - Create User model
   - Run first migration

3. **Registration API**
   - POST `/api/auth/register`
   - Validate input (email format, password strength)
   - Hash password with bcrypt
   - Save to database
   - Return success/error

4. **Login API**
   - POST `/api/auth/login`
   - Check email exists
   - Compare password with hash
   - Generate JWT token
   - Return token + user info

5. **Middleware**
   - `authMiddleware.js` - Verify JWT token
   - `roleMiddleware.js` - Check user role
   - `errorHandler.js` - Centralized error handling

#### Test:
- Use Postman or Thunder Client to test registration
- Test login and receive JWT token
- Test protected routes with token

---

### **PHASE 2: Vehicle Management (Week 3)**

#### Goals:
- [ ] CRUD operations for vehicles
- [ ] Vehicle status management
- [ ] Image upload functionality

#### What to Build:
1. **Vehicle Model & Controller**
   - GET `/api/vehicles` - List all vehicles
   - GET `/api/vehicles/:id` - Get single vehicle
   - POST `/api/vehicles` - Create vehicle (Admin only)
   - PUT `/api/vehicles/:id` - Update vehicle (Admin/SAR)
   - DELETE `/api/vehicles/:id` - Delete vehicle (Admin only)

2. **Vehicle Filters**
   - GET `/api/vehicles?status=available`
   - GET `/api/vehicles?type=van`
   - GET `/api/vehicles?seats=7`

3. **Image Upload**
   - Use Multer for file upload
   - Store images in `uploads/vehicles/`
   - Return image URL in response

#### Test:
- Create vehicles via API
- Upload vehicle images
- Filter vehicles by status
- Update vehicle from frontend

---

### **PHASE 3: Reservation System (Week 4)**

#### Goals:
- [ ] Create reservation API
- [ ] Conflict detection (double-booking prevention)
- [ ] Reservation history

#### What to Build:
1. **Reservation Endpoints**
   - POST `/api/reservations` - Create reservation
   - GET `/api/reservations` - List reservations (filtered by user role)
   - GET `/api/reservations/:id` - Get single reservation
   - PUT `/api/reservations/:id` - Update reservation
   - DELETE `/api/reservations/:id` - Cancel reservation

2. **Double-Booking Prevention**
   - Check if vehicle is available for date/time
   - Query existing reservations for conflicts
   - Lock vehicle when approved
   - Release vehicle when completed

3. **Availability Check**
   - GET `/api/vehicles/available?date=2025-10-20&time=09:00`
   - Return only available vehicles

#### Test:
- Create reservation from frontend
- Try booking same vehicle twice (should fail)
- View reservation history

---

### **PHASE 4: Approval Workflow (Week 5)**

#### Goals:
- [ ] Multi-level approval system
- [ ] Auto-routing to next approver
- [ ] Approval history

#### What to Build:
1. **Approval Logic**
   - When lecturer creates reservation → status = 'pending'
   - HOD approves → status = 'hod_approved', route to Dean
   - Dean approves → status = 'dean_approved', route to SAR
   - SAR approves → status = 'sar_approved', route to Registrar
   - Registrar approves → status = 'registrar_approved', assign vehicle

2. **Approval Endpoints**
   - POST `/api/approvals/:reservationId/approve` - Approve
   - POST `/api/approvals/:reservationId/reject` - Reject with reason
   - GET `/api/approvals/pending` - Get pending approvals for role

3. **Notification Trigger**
   - When status changes → send email/SMS to next approver
   - When approved → notify lecturer
   - When rejected → notify lecturer with reason

#### Test:
- Create reservation as Lecturer
- Approve as HOD → check Dean receives notification
- Complete full approval chain

---

### **PHASE 5: Notification System (Week 6)**

#### Goals:
- [ ] Email notifications
- [ ] SMS notifications (optional)
- [ ] In-app notifications

#### What to Build:
1. **Email Service**
   - Configure Nodemailer with SMTP
   - Create email templates (HTML)
   - Send on events:
     - Registration confirmation
     - Reservation created
     - Approval status change
     - Password reset

2. **SMS Service** (Optional)
   - Set up Twilio account
   - Send SMS on critical events
   - SMS for urgent approvals

3. **In-App Notifications**
   - POST `/api/notifications` - Create notification
   - GET `/api/notifications` - Get user notifications
   - PUT `/api/notifications/:id/read` - Mark as read
   - DELETE `/api/notifications/:id` - Delete

#### Test:
- Receive email on registration
- Get notification badge in dashboard
- Mark notification as read

---

### **PHASE 6: Maintenance Module (Week 7)**

#### Goals:
- [ ] Schedule maintenance
- [ ] Track maintenance history
- [ ] Maintenance reminders

#### What to Build:
1. **Maintenance Endpoints**
   - POST `/api/maintenance` - Schedule maintenance
   - GET `/api/maintenance` - List all maintenance
   - GET `/api/maintenance/vehicle/:vehicleId` - Vehicle history
   - PUT `/api/maintenance/:id` - Update status/cost
   - DELETE `/api/maintenance/:id` - Cancel

2. **Automatic Alerts**
   - Check mileage → alert when > 5000 km since last service
   - Check date → alert 7 days before scheduled service

#### Test:
- Schedule maintenance
- Mark vehicle as 'maintenance' status
- Complete maintenance → vehicle back to 'available'

---

### **PHASE 7: Reports & Analytics (Week 8)**

#### Goals:
- [ ] Generate reports
- [ ] Usage statistics
- [ ] PDF export

#### What to Build:
1. **Report Endpoints**
   - GET `/api/reports/usage?startDate=&endDate=` - Usage report
   - GET `/api/reports/vehicle/:vehicleId` - Vehicle report
   - GET `/api/reports/department/:dept` - Department usage
   - GET `/api/reports/analytics` - Dashboard statistics

2. **PDF Generation**
   - POST `/api/reports/pdf` - Generate PDF report
   - Use PDFKit to create formatted PDF
   - Return download URL

3. **Statistics**
   - Total reservations count
   - Most used vehicles
   - Peak booking times
   - Department-wise usage

#### Test:
- Generate monthly usage report
- Download PDF report
- View analytics in dashboard

---

### **PHASE 8: Integration (Week 9)**

#### Goals:
- [ ] Connect all frontend pages to backend
- [ ] Replace static data with API calls
- [ ] Handle loading states and errors

#### What to Build:
1. **Update Frontend JavaScript**
   - Add fetch/axios calls to all forms
   - Replace hardcoded data with API responses
   - Add loading spinners
   - Show error messages

2. **Example: Login Page Update**
```javascript
// In login.html, add this JavaScript
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Save token
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect based on role
            switch(data.user.role) {
                case 'admin': window.location.href = 'admin-dashboard.html'; break;
                case 'lecturer': window.location.href = 'lecturer-dashboard-new.html'; break;
                // ... other roles
            }
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please try again.');
    }
}
```

3. **Update All Forms**
   - Signup form
   - Reservation form
   - Vehicle management
   - Approval actions

#### Test:
- Complete end-to-end flow
- Login → Create reservation → Approve → Complete

---

### **PHASE 9: Security Hardening (Week 10)**

#### Goals:
- [ ] Implement all security measures
- [ ] Input validation
- [ ] Rate limiting
- [ ] HTTPS (production)

#### What to Build:
1. **Input Validation**
   - Use `express-validator` on all endpoints
   - Sanitize user input
   - Prevent SQL injection (use parameterized queries)
   - Prevent XSS attacks

2. **Security Headers**
   - Use Helmet.js
   - Set CORS properly
   - Add CSP (Content Security Policy)

3. **Rate Limiting**
```javascript
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 attempts
    message: 'Too many login attempts, please try again later'
});

app.post('/api/auth/login', loginLimiter, authController.login);
```

4. **Password Reset**
   - POST `/api/auth/forgot-password` - Request reset
   - Generate unique token
   - Send email with reset link
   - POST `/api/auth/reset-password` - Reset with token

#### Test:
- Try SQL injection (should fail)
- Exceed rate limit (should block)
- Reset password flow

---

### **PHASE 10: Testing (Week 11)**

#### Goals:
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Achieve >80% code coverage

#### What to Build:
1. **Unit Tests (Jest)**
```javascript
// tests/auth.test.js
describe('Authentication', () => {
    test('should register new user', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                email: 'test@example.com',
                password: 'Test@1234',
                firstName: 'Test',
                lastName: 'User',
                role: 'lecturer'
            });
        
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('user');
    });
    
    test('should reject duplicate email', async () => {
        // Register twice with same email
        // Expect second to fail
    });
});
```

2. **Integration Tests**
   - Test complete workflows
   - Test API endpoints in sequence
   - Test error scenarios

3. **Run Tests**
```bash
npm test
npm test -- --coverage
```

#### Test:
- All tests pass
- Coverage report generated

---

### **PHASE 11: Deployment (Week 12)**

#### Goals:
- [ ] Deploy backend to cloud
- [ ] Deploy database
- [ ] Deploy frontend
- [ ] Set up domain and SSL

#### Options:

**Option A: Heroku (Easiest)**
- Backend: Heroku dyno (free tier)
- Database: ClearDB MySQL addon
- Frontend: GitHub Pages or Netlify

**Option B: VPS (DigitalOcean/Linode)**
- Full control
- Ubuntu server
- Nginx as reverse proxy
- PM2 for process management

**Option C: AWS (Enterprise)**
- EC2 for backend
- RDS for MySQL
- S3 for static files
- CloudFront CDN

**Deployment Steps (Heroku Example):**
```bash
# Install Heroku CLI
heroku login

# Create app
heroku create vehicle-management-api

# Add MySQL addon
heroku addons:create cleardb:ignite

# Get database URL
heroku config:get CLEARDB_DATABASE_URL

# Update .env with Heroku database

# Deploy
git add .
git commit -m "Ready for deployment"
git push heroku main

# Run migrations
heroku run node src/migrations/run.js
```

---

## 🔗 API ENDPOINTS DESIGN

### **Authentication Endpoints**
```
POST   /api/auth/register           Register new user
POST   /api/auth/login              Login user
POST   /api/auth/logout             Logout user
GET    /api/auth/me                 Get current user info
POST   /api/auth/forgot-password    Request password reset
POST   /api/auth/reset-password     Reset password with token
PUT    /api/auth/change-password    Change password (authenticated)
```

### **User Management Endpoints**
```
GET    /api/users                   List all users (Admin only)
GET    /api/users/:id               Get user by ID
PUT    /api/users/:id               Update user
DELETE /api/users/:id               Delete user (Admin only)
PUT    /api/users/:id/activate      Activate user account
PUT    /api/users/:id/deactivate    Deactivate user account
```

### **Vehicle Endpoints**
```
GET    /api/vehicles                List all vehicles
GET    /api/vehicles/:id            Get vehicle by ID
POST   /api/vehicles                Create vehicle (Admin/SAR)
PUT    /api/vehicles/:id            Update vehicle (Admin/SAR)
DELETE /api/vehicles/:id            Delete vehicle (Admin only)
GET    /api/vehicles/available      Get available vehicles
POST   /api/vehicles/:id/upload     Upload vehicle image
```

### **Reservation Endpoints**
```
GET    /api/reservations            List reservations (filtered by role)
GET    /api/reservations/:id        Get reservation by ID
POST   /api/reservations            Create reservation
PUT    /api/reservations/:id        Update reservation
DELETE /api/reservations/:id        Cancel reservation
GET    /api/reservations/my         Get my reservations (Lecturer)
GET    /api/reservations/history    Get reservation history
```

### **Approval Endpoints**
```
GET    /api/approvals/pending       Get pending approvals for my role
POST   /api/approvals/:id/approve   Approve reservation
POST   /api/approvals/:id/reject    Reject reservation
GET    /api/approvals/history       Get approval history
```

### **Maintenance Endpoints**
```
GET    /api/maintenance             List all maintenance records
GET    /api/maintenance/:id         Get maintenance by ID
POST   /api/maintenance             Schedule maintenance
PUT    /api/maintenance/:id         Update maintenance
DELETE /api/maintenance/:id         Cancel maintenance
GET    /api/maintenance/vehicle/:id Vehicle maintenance history
GET    /api/maintenance/upcoming    Upcoming maintenance
```

### **Notification Endpoints**
```
GET    /api/notifications           Get my notifications
GET    /api/notifications/:id       Get notification by ID
PUT    /api/notifications/:id/read  Mark as read
DELETE /api/notifications/:id       Delete notification
PUT    /api/notifications/read-all  Mark all as read
```

### **Report Endpoints**
```
GET    /api/reports/usage           Usage statistics
GET    /api/reports/vehicle/:id     Vehicle usage report
GET    /api/reports/department/:id  Department usage report
POST   /api/reports/custom          Generate custom report
POST   /api/reports/pdf             Generate PDF report
GET    /api/reports/analytics       Dashboard analytics
```

---

## 🔒 SECURITY BEST PRACTICES

### **1. Password Security**
```javascript
// NEVER store plain passwords
// ALWAYS hash with bcrypt

const bcrypt = require('bcryptjs');

// Hash password (on registration)
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password (on login)
const isMatch = await bcrypt.compare(password, user.password_hash);
```

### **2. JWT Authentication**
```javascript
const jwt = require('jsonwebtoken');

// Generate token (on login)
const token = jwt.sign(
    { userId: user.user_id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
);

// Verify token (middleware)
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### **3. Environment Variables**
```bash
# .env file (NEVER commit to Git!)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=vehicle_management_db

JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE=+1234567890

NODE_ENV=development
PORT=5000
```

### **4. Input Validation**
```javascript
const { body, validationResult } = require('express-validator');

// Validation rules
const registrationValidation = [
    body('email').isEmail().normalizeEmail(),
    body('password')
        .isLength({ min: 8 })
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/),
    body('firstName').trim().notEmpty().escape(),
    body('role').isIn(['lecturer', 'hod', 'dean', 'sar', 'registrar', 'admin'])
];

// In route
router.post('/register', registrationValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    // Proceed with registration...
});
```

### **5. SQL Injection Prevention**
```javascript
// ✅ GOOD - Using Sequelize (parameterized queries)
const user = await User.findOne({ where: { email: req.body.email } });

// ❌ BAD - Never concatenate SQL
// const query = `SELECT * FROM users WHERE email = '${req.body.email}'`;
```

### **6. CORS Configuration**
```javascript
const cors = require('cors');

// Development
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

// Production
app.use(cors({
    origin: 'https://yourdomain.com',
    credentials: true,
    optionsSuccessStatus: 200
}));
```

---

## 🧪 TESTING STRATEGY

### **Unit Tests**
Test individual functions in isolation

```javascript
// utils/validators.test.js
const { isValidEmail, isStrongPassword } = require('../utils/validators');

describe('Validators', () => {
    test('validates correct email', () => {
        expect(isValidEmail('test@example.com')).toBe(true);
        expect(isValidEmail('invalid-email')).toBe(false);
    });
    
    test('validates strong password', () => {
        expect(isStrongPassword('Test@1234')).toBe(true);
        expect(isStrongPassword('weak')).toBe(false);
    });
});
```

### **Integration Tests**
Test API endpoints end-to-end

```javascript
// tests/auth.integration.test.js
const request = require('supertest');
const app = require('../src/server');

describe('POST /api/auth/register', () => {
    test('should create new user', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                email: 'newuser@example.com',
                password: 'Test@1234',
                firstName: 'Test',
                lastName: 'User',
                role: 'lecturer',
                department: 'Computer Science'
            });
        
        expect(response.status).toBe(201);
        expect(response.body.user).toHaveProperty('email', 'newuser@example.com');
        expect(response.body).toHaveProperty('token');
    });
});
```

### **Test Coverage**
```bash
# Run tests with coverage
npm test -- --coverage

# View coverage report
open coverage/lcov-report/index.html
```

---

## 🚀 DEPLOYMENT GUIDE

### **Pre-Deployment Checklist**
- [ ] All environment variables in `.env.production`
- [ ] Database migrations tested
- [ ] All tests passing
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Error logging set up (e.g., Winston, Morgan)
- [ ] HTTPS certificate obtained
- [ ] Domain name configured

### **Heroku Deployment**
```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add MySQL
heroku addons:create cleardb:ignite

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Check logs
heroku logs --tail
```

### **VPS Deployment (Ubuntu)**
```bash
# Connect to server
ssh root@your_server_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Install MySQL
apt install -y mysql-server

# Install Nginx
apt install -y nginx

# Install PM2 (process manager)
npm install -g pm2

# Clone your repo
git clone https://github.com/yourusername/vehicle-management.git
cd vehicle-management/backend

# Install dependencies
npm install --production

# Start app with PM2
pm2 start src/server.js --name vehicle-api
pm2 startup
pm2 save

# Configure Nginx reverse proxy
nano /etc/nginx/sites-available/vehicle-api

# Add this config:
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
ln -s /etc/nginx/sites-available/vehicle-api /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx

# Install SSL certificate (Let's Encrypt)
apt install certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com
```

---

## 📚 LEARNING RESOURCES

### **Node.js & Express**
- [Official Node.js Docs](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

### **MySQL & Sequelize**
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Sequelize ORM Docs](https://sequelize.org/docs/v6/)
- [SQL Tutorial (W3Schools)](https://www.w3schools.com/sql/)

### **Authentication & Security**
- [JWT.io](https://jwt.io/introduction)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

### **Testing**
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest for API Testing](https://github.com/visionmedia/supertest)

### **YouTube Tutorials**
- "Node.js REST API Tutorial" - Traversy Media
- "Express.js & MySQL Full Course" - Programming with Mosh
- "JWT Authentication" - Web Dev Simplified
- "Deploy Node.js App" - The Net Ninja

### **Online Courses**
- [The Complete Node.js Developer Course](https://www.udemy.com/course/the-complete-nodejs-developer-course-2/) (Udemy)
- [Node.js, Express, MongoDB Bootcamp](https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/) (Udemy)
- [freeCodeCamp Backend Certification](https://www.freecodecamp.org/learn/back-end-development-and-apis/)

---

## 🆘 COMMON ISSUES & SOLUTIONS

### **Issue: CORS Error**
```javascript
// Solution: Configure CORS properly
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
```

### **Issue: Database Connection Failed**
```javascript
// Solution: Check connection config
// Verify DB_HOST, DB_USER, DB_PASSWORD in .env
// Test MySQL is running: mysql -u root -p
```

### **Issue: Token Invalid**
```javascript
// Solution: Check JWT_SECRET is same in .env
// Ensure token is sent in Authorization header: Bearer <token>
```

### **Issue: Port Already in Use**
```bash
# Solution: Kill process on port
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:5000 | xargs kill
```

---

## 📞 NEXT STEPS

1. **Choose Your Stack** → Node.js recommended
2. **Install Software** → Node.js, MySQL, Git, VS Code
3. **Create Backend Folder** → Follow structure above
4. **Initialize Project** → `npm init -y`
5. **Install Packages** → Copy package.json dependencies
6. **Create Database** → Run schema.sql
7. **Build Phase 1** → Authentication (register + login)
8. **Test with Postman** → Verify APIs work
9. **Connect Frontend** → Update JavaScript to call API
10. **Iterate** → One module at a time

---

## 💡 FINAL TIPS

✅ **Start Simple** - Get authentication working first before moving to complex features

✅ **Test Everything** - Use Postman to test each endpoint before connecting frontend

✅ **Use Git** - Commit frequently with meaningful messages

✅ **Read Error Messages** - They usually tell you exactly what's wrong

✅ **Google is Your Friend** - Stack Overflow has answers to 99% of issues

✅ **Don't Repeat Yourself (DRY)** - Create reusable functions and middleware

✅ **Document as You Go** - Add comments, update README

✅ **Ask for Help** - Join Node.js Discord, Reddit r/node, Stack Overflow

---

**Good Luck! 🚀**

Remember: Building a backend takes time. Be patient, test frequently, and build one feature at a time. You've got the frontend done (which is impressive!), now it's time to bring it to life with a solid backend.

---

*Guide Created: October 17, 2025*  
*For: Vehicle Management System - University of Kelaniya*  
*Next Steps: Begin with Phase 1 - Authentication*
