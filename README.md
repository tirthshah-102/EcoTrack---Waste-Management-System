# EcoTrack - Waste Management System

## Table of Contents
- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [Database Models](#database-models)
- [API Documentation](#api-documentation)
- [User Roles & Authentication](#user-roles--authentication)
- [Usage Guide](#usage-guide)
- [Environment Variables](#environment-variables)
- [Future Enhancements](#future-enhancements)

---

## Project Overview

**EcoTrack** is a modern waste management and garbage collection system designed to streamline the process of scheduling waste pickup and managing submissions. The platform connects regular users who need waste collection with admin personnel who manage and track these pickups. This system was developed for the Vadodara Hackathon 6.0.

**Application Name:** EcoTrack - Waste Management Solutions
**Target Users:** Households, Businesses, and Waste Management Administrative Staff
**Location:** Vadodara, India

---

## Problem Statement

Traditional waste management systems suffer from several critical challenges:

1. **Lack of Organization**: No structured way for citizens to report waste collection needs
2. **Poor Communication**: Citizens don't know when their waste will be picked up
3. **Inefficient Tracking**: No real-time status updates or tracking of submissions
4. **Manual Management**: Admin staff manage requests through unstructured methods (phone calls, emails)
5. **No Digital Records**: Difficulty in maintaining historical data and generating reports
6. **Scheduling Conflicts**: Users can't schedule pickups at convenient times
7. **Status Opacity**: Users are unaware of their request status (pending, picked, completed)

---

## Solution

EcoTrack provides a comprehensive digital platform that:

- **Empowers Users**: Citizens can submit waste collection requests online anytime, anywhere
- **Enables Scheduling**: Users can schedule pickups at their preferred date and time
- **Real-time Tracking**: Users receive instant status updates (pending → picked → completed)
- **Admin Dashboard**: Administrative staff can view all submissions, update statuses, and manage requests efficiently
- **Secure Authentication**: Role-based access control ensures only authorized users access specific features
- **Data Persistence**: All submissions and user data are stored in a centralized database
- **Scalability**: Built on modern web technologies to handle increasing demand

---

## Features

### For Regular Users
✅ **User Registration & Authentication**
- Secure sign-up with email and password
- Password encryption using bcrypt
- Session-based authentication

✅ **Waste Submission Management**
- Submit waste collection requests with details
- Specify waste type (plastic, organic, mixed, etc.)
- Provide description of waste
- View all personal submissions with status

✅ **Pickup Scheduling**
- Schedule pickup dates for waste collection
- View all scheduled pickups
- Track pickup history

✅ **Request Management**
- Edit pending submissions (not yet picked)
- Delete pending submissions before pickup
- No editing allowed once pickup is scheduled

✅ **Dashboard**
- Personal dashboard showing all submissions
- Filter submissions by status (pending, picked, completed)
- View scheduled pickups

### For Administrators
✅ **Admin Authentication**
- Secure admin login with separate credentials
- Role-based access control

✅ **Comprehensive Dashboard**
- View all waste submissions from all users
- See user details associated with each submission
- Monitor system-wide requests

✅ **Status Management**
- Update submission status (pending → picked → completed)
- Track real-time progress of pickups

✅ **Request Management**
- Delete inappropriate or duplicate submissions
- Manage the complete lifecycle of waste requests

---

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5.1.0
- **Database**: MongoDB with Mongoose 8.18.0
- **Authentication**: Express-session + bcrypt
- **Utilities**: CORS, body-parser, dotenv

### Frontend
- **HTML5**: Semantic markup for all pages
- **CSS3**: Modern styling with responsive design
- **JavaScript**: Client-side form handling and API interactions
- **Font Awesome**: Icons for UI enhancement

### DevOps & Configuration
- **Environment Management**: dotenv for secure configuration
- **Database**: MongoDB (Cloud or Local)

---

## Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (Local or MongoDB Atlas)
- **Git** (optional)

### Step 1: Clone or Download the Project
```bash
cd "d:\Hackthon\Vadodara 6.0"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- express
- mongoose
- dotenv
- express-session
- body-parser
- cors
- bcrypt (if needed)

### Step 3: Set Up Environment Variables
Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecotrack
SESSION_SECRET=your_secret_session_key_here
PORT=5000
```

**Note**: Get your MongoDB URI from MongoDB Atlas or use local MongoDB connection string.

### Step 4: Seed Admin User (Optional)
```bash
node seedAdmin.js
```

This creates a default admin account:
- **Email**: admin@ecotrack.com
- **Password**: admin123

### Step 5: Start the Server
```bash
node server.js
```

You should see:
```
MongoDB connected
Server running on port 5000
```

### Step 6: Access the Application
Open your browser and navigate to:
```
http://localhost:5000
```

---

## Project Structure

```
Vadodara 6.0/
│
├── public/                      # Frontend static files
│   ├── index.html              # Landing page
│   ├── home.html               # Home page
│   ├── login.html              # User login page
│   ├── register.html           # User registration page
│   ├── dashboard.html          # User dashboard (submissions)
│   ├── submit.html             # Waste submission form
│   ├── pickup.html             # User pickup history
│   ├── about.html              # About page
│   ├── admin-login.html        # Admin login page
│   └── admin-dashboard.html    # Admin dashboard (all submissions)
│
├── routes/                      # API route handlers
│   ├── auth.js                 # User authentication routes
│   ├── submit.js               # Waste submission routes
│   ├── pickup.js               # Pickup scheduling routes
│   └── admin.js                # Admin management routes
│
├── models/                      # Database schemas
│   ├── user.js                 # User model
│   └── submission.js           # Waste submission model
│
├── config/                      # Configuration files
│   └── db.js                   # Database connection (optional)
│
├── server.js                    # Main entry point
├── seedAdmin.js                # Admin seeding script
├── package.json                # Project dependencies
├── .env                        # Environment variables (create this)
└── README.md                   # This file
```

---

## Database Models

### User Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  role: String ('user' or 'admin', default: 'user'),
  createdAt: Date (default: now)
}
```

**Features**:
- Automatic password hashing before saving using bcrypt
- Password comparison method for authentication
- Role-based access control (user vs admin)

### Submission Model
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User, required),
  typeOfWaste: String (required),
  description: String,
  status: String ('pending', 'picked', 'completed', default: 'pending'),
  scheduledPickup: Date,
  createdAt: Date (default: now)
}
```

**Status Lifecycle**:
- **pending**: Initial state, user can edit/delete
- **picked**: Pickup scheduled, cannot be edited
- **completed**: Pickup completed

---

## API Documentation

### Authentication Routes (`/api/auth`)

#### 1. Register User
```
POST /api/auth/register
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password123"
}

Response (201):
{
  "msg": "User registered successfully"
}

Error (400):
{
  "msg": "User already exists"
}
```

#### 2. Login User
```
POST /api/auth/login
Content-Type: application/json

Body:
{
  "email": "john@example.com",
  "password": "secure_password123"
}

Response (200):
{
  "msg": "Login successful",
  "role": "user"
}

Error (400):
{
  "msg": "Invalid credentials"
}
```

#### 3. Logout User
```
POST /api/auth/logout

Response (200):
{
  "msg": "Logged out successfully"
}
```

---

### Waste Submission Routes (`/api/submit`)

#### 1. Create Submission
```
POST /api/submit
Authorization: Session (user required)
Content-Type: application/json

Body:
{
  "typeOfWaste": "plastic",
  "description": "5 bags of plastic waste",
  "scheduledPickup": "2024-05-01T10:00:00Z"
}

Response (201):
{
  "msg": "Submission created successfully",
  "submission": { /* submission object */ }
}
```

#### 2. Get User's Submissions
```
GET /api/submit
Authorization: Session (user required)

Response (200):
[
  {
    "_id": "...",
    "user": "...",
    "typeOfWaste": "plastic",
    "description": "5 bags of plastic waste",
    "status": "pending",
    "scheduledPickup": "2024-05-01T10:00:00Z",
    "createdAt": "2024-04-25T...",
  },
  ...
]
```

#### 3. Update Submission (Pending Only)
```
PUT /api/submit/:id
Authorization: Session (user required)
Content-Type: application/json

Body:
{
  "typeOfWaste": "organic",
  "description": "Updated description",
  "scheduledPickup": "2024-05-02T14:00:00Z"
}

Response (200):
{
  "msg": "Submission updated",
  "submission": { /* updated submission */ }
}

Error (403):
{
  "msg": "Cannot edit submission once pickup is scheduled"
}
```

#### 4. Delete Submission (Pending Only)
```
DELETE /api/submit/:id
Authorization: Session (user required)

Response (200):
{
  "msg": "Submission deleted"
}

Error (403):
{
  "msg": "Cannot delete submission once pickup is scheduled"
}
```

---

### Pickup Routes (`/api/pickup`)

#### 1. Schedule Pickup
```
POST /api/pickup/schedule/:id
Authorization: Session (user required)
Content-Type: application/json

Body:
{
  "scheduledPickup": "2024-05-01T10:00:00Z"
}

Response (200):
{
  "msg": "Pickup scheduled successfully",
  "submission": { /* submission with status: 'picked' */ }
}
```

#### 2. View Scheduled Pickups
```
GET /api/pickup
Authorization: Session (user required)

Response (200):
[
  {
    "_id": "...",
    "user": "...",
    "typeOfWaste": "plastic",
    "status": "picked",
    "scheduledPickup": "2024-05-01T10:00:00Z"
  },
  {
    "_id": "...",
    "user": "...",
    "typeOfWaste": "organic",
    "status": "completed",
    "scheduledPickup": "2024-04-25T..."
  },
  ...
]
```

---

### Admin Routes (`/api/admin`)

#### 1. Admin Login
```
POST /api/admin/login
Content-Type: application/json

Body:
{
  "email": "admin@ecotrack.com",
  "password": "admin123"
}

Response (200):
{
  "msg": "Admin login successful"
}

Error (400):
{
  "msg": "Invalid credentials"
}
```

#### 2. Admin Logout
```
POST /api/admin/logout

Response (200):
{
  "msg": "Admin logged out successfully"
}
```

#### 3. Get All Submissions
```
GET /api/admin/submissions
Authorization: Session (admin required)

Response (200):
[
  {
    "_id": "...",
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "typeOfWaste": "plastic",
    "description": "5 bags",
    "status": "pending",
    "scheduledPickup": "2024-05-01T10:00:00Z"
  },
  ...
]
```

#### 4. Update Submission Status
```
PUT /api/admin/submissions/:id/status
Authorization: Session (admin required)
Content-Type: application/json

Body:
{
  "status": "picked"  // or "completed"
}

Response (200):
{
  "msg": "Submission status updated",
  "submission": { /* updated submission */ }
}
```

#### 5. Delete Submission
```
DELETE /api/admin/submissions/:id
Authorization: Session (admin required)

Response (200):
{
  "msg": "Submission deleted"
}

Error (404):
{
  "msg": "Submission not found"
}
```

---

## User Roles & Authentication

### Role-Based Access Control

| Feature | User | Admin |
|---------|------|-------|
| Register | ✅ | ✗ |
| Login | ✅ | ✅ |
| Submit Waste Request | ✅ | ✗ |
| Edit Own Submission | ✅ (pending only) | ✗ |
| Delete Own Submission | ✅ (pending only) | ✗ |
| View Own Pickups | ✅ | ✗ |
| View All Submissions | ✗ | ✅ |
| Update Submission Status | ✗ | ✅ |
| Delete Any Submission | ✗ | ✅ |

### Authentication Flow

1. **User Registration**: Creates a new user account with encrypted password
2. **Session Creation**: Upon login, express-session creates a session with:
   - `userId`: User's unique MongoDB ID
   - `role`: Either 'user' or 'admin'
3. **Authorization Checks**: Middleware functions verify session exists and has correct role
4. **Logout**: Session is destroyed, cookies are cleared

---

## Usage Guide

### For Regular Users

#### Step 1: Register
1. Navigate to `/register.html`
2. Enter Name, Email, Password
3. Click "Register"
4. Redirected to login page

#### Step 2: Login
1. Navigate to `/login.html`
2. Enter Email and Password
3. Click "Login"
4. Redirected to dashboard

#### Step 3: Submit Waste Request
1. Click "Submit Waste" or navigate to `/submit.html`
2. Fill out the form:
   - Type of Waste (dropdown)
   - Description
   - Preferred Pickup Date
3. Click "Submit Request"

#### Step 4: View & Manage Submissions
1. Go to Dashboard `/dashboard.html`
2. View all your submissions with status
3. For **pending** submissions:
   - Click "Edit" to modify details
   - Click "Delete" to remove request
4. Once status changes to "picked", no edits are allowed

#### Step 5: Schedule & Track Pickups
1. Navigate to `/pickup.html`
2. View all scheduled pickups with dates
3. View completed pickups

### For Admins

#### Step 1: Admin Login
1. Navigate to `/admin-login.html`
2. Default credentials:
   - Email: `admin@ecotrack.com`
   - Password: `admin123`
3. Redirected to admin dashboard

#### Step 2: View All Submissions
1. Admin Dashboard shows all submissions from all users
2. See user details (name, email) associated with each submission
3. View submission type, description, and status

#### Step 3: Update Submission Status
1. Click "Update Status" on any submission
2. Select new status: "pending" → "picked" → "completed"
3. Changes are saved immediately

#### Step 4: Delete Submissions
1. Click "Delete" on any submission
2. Submission is removed from the system

#### Step 5: Logout
1. Click "Logout" button
2. Session ends, redirected to home page

---

## Environment Variables

Create a `.env` file in the root directory with these variables:

```env
# Database Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecotrack
# Or for local MongoDB:
# MONGO_URI=mongodb://localhost:27017/ecotrack

# Session Configuration
SESSION_SECRET=your_super_secret_key_change_this_in_production

# Server Configuration
PORT=5000
NODE_ENV=development
```

### How to Get MongoDB URI

#### Option 1: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Click "Connect"
5. Select "Connect your application"
6. Copy the connection string
7. Replace `<username>` and `<password>` with your credentials

#### Option 2: Local MongoDB
```env
MONGO_URI=mongodb://localhost:27017/ecotrack
```

---

## Future Enhancements

### Phase 2 Features
- 📍 **GPS Integration**: Track pickup vehicle location in real-time
- 📧 **Email Notifications**: Send status updates via email
- 📱 **Mobile App**: Native iOS and Android applications
- 💰 **Payment Integration**: Online payment for premium services
- ⭐ **Rating System**: Users rate service quality
- 📊 **Analytics Dashboard**: Detailed statistics and reports for admins
- 🔔 **SMS Alerts**: WhatsApp/SMS notifications for pickups
- 🗺️ **Service Area Mapping**: Show coverage areas
- 📝 **Waste History Reports**: Download pickup history as PDF
- 🌍 **Multi-language Support**: Support for local languages

### Technical Improvements
- ✔️ Add JWT authentication instead of sessions
- ✔️ Implement refresh tokens for better security
- ✔️ Add rate limiting for API endpoints
- ✔️ Implement comprehensive error handling
- ✔️ Add logging system (Winston/Morgan)
- ✔️ Create automated tests (Jest/Mocha)
- ✔️ Docker containerization for deployment
- ✔️ Redis caching for performance
- ✔️ Database indexing for faster queries
- ✔️ Complete frontend HTML/CSS/JS implementation

---

## Security Considerations

✅ **Implemented**:
- Password hashing with bcrypt
- Session-based authentication
- CORS protection
- Role-based access control
- User data isolation (users can only see their own data)

⚠️ **Recommended for Production**:
- Use HTTPS instead of HTTP
- Implement rate limiting
- Add CSRF protection
- Use environment variables for all sensitive data
- Implement comprehensive input validation
- Add request size limits
- Enable security headers (helmet.js)
- Regular security audits
- SQL injection prevention (using Mongoose ODM)
- XSS protection

---

## Data Flow Diagram

```
┌──────────────────────────┐
│   Regular User Browser   │
└───────────┬──────────────┘
            │
            ├─→ /api/auth/register (Create Account)
            ├─→ /api/auth/login (Authenticate)
            ├─→ /api/submit (Create Waste Request)
            ├─→ /api/submit (View Own Requests)
            ├─→ /api/submit/:id (Edit Request)
            ├─→ /api/pickup/schedule/:id (Schedule Pickup)
            ├─→ /api/pickup (View Pickups)
            └─→ /api/auth/logout (Logout)
                            │
                            ▼
            ┌───────────────────────────┐
            │   Express.js Server       │
            │  (Port 5000)              │
            │ ┌───────────────────────┐ │
            │ │ Auth Routes           │ │
            │ │ Submit Routes         │ │
            │ │ Pickup Routes         │ │
            │ │ Admin Routes          │ │
            │ └───────────────────────┘ │
            └───────────┬───────────────┘
                        │
                        ▼
            ┌───────────────────────────┐
            │    MongoDB Atlas/Local    │
            │                           │
            │ ┌──────────┐ ┌──────────┐ │
            │ │ Users    │ │Submission│ │
            │ │Collection│ │Collection│ │
            │ └──────────┘ └──────────┘ │
            └───────────────────────────┘
```

---

## Troubleshooting

### Issue: MongoDB Connection Error
**Solution**: 
- Check MONGO_URI in `.env` file
- Ensure MongoDB is running (for local setup)
- Verify MongoDB Atlas whitelist allows your IP

### Issue: Port 5000 Already in Use
**Solution**:
```bash
# Change PORT in .env file to 5001 or higher
PORT=5001
```

### Issue: Session Not Persisting
**Solution**:
- Ensure SESSION_SECRET is set in `.env`
- Check that cookies are enabled in browser
- Verify express-session is properly configured

### Issue: User Can't Edit After Scheduling Pickup
**Expected Behavior**: Users can only edit submissions with status "pending". Once scheduled (status becomes "picked"), editing is disabled by design.

---

## Support & Contact

For issues, feature requests, or questions:
- **Project**: EcoTrack Waste Management System
- **Hackathon**: Vadodara 6.0
- **Last Updated**: April 2025

---

## License

This project is created for the Hackathon and may be used for educational purposes.

---

## Contributing

To contribute improvements:
1. Fork/Clone the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit for review

---

**Thank you for using EcoTrack! Together, let's make waste management smarter and cleaner.** ♻️🌍
