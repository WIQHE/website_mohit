# 🎵 Music Portfolio Website - Complete Project Structure

## 📁 Project Tree

```
website_mohit/
│
├── 📄 README.md                    # Client proposal document
├── 📄 SETUP.md                     # Detailed setup instructions
├── 📄 PROJECT_README.md            # Technical documentation
├── 📄 DEVELOPMENT_STATUS.md        # Current progress and next steps
│
├── 🔧 backend/                     # Node.js + Express Backend
│   ├── 📁 controllers/             # Business logic layer
│   │   ├── authController.js       # Authentication logic
│   │   ├── courseController.js     # Course management logic
│   │   ├── userController.js       # User management logic
│   │   ├── enrollmentController.js # Enrollment logic
│   │   ├── paymentController.js    # Payment processing logic
│   │   └── portfolioController.js  # Portfolio management logic
│   │
│   ├── 📁 models/                  # MongoDB Schemas
│   │   ├── User.js                 # User schema (auth, roles, profile)
│   │   ├── Course.js               # Course schema (details, materials)
│   │   ├── Enrollment.js           # Enrollment schema (student-course)
│   │   ├── Payment.js              # Payment schema (transactions)
│   │   └── Portfolio.js            # Portfolio schema (showcase items)
│   │
│   ├── 📁 routes/                  # API Endpoints
│   │   ├── auth.js                 # /api/auth/* endpoints
│   │   ├── courses.js              # /api/courses/* endpoints
│   │   ├── users.js                # /api/users/* endpoints
│   │   ├── enrollments.js          # /api/enrollments/* endpoints
│   │   ├── payments.js             # /api/payments/* endpoints
│   │   └── portfolio.js            # /api/portfolio/* endpoints
│   │
│   ├── 📁 middleware/              # Custom middleware
│   │   ├── auth.js                 # JWT verification & authorization
│   │   └── upload.js               # File upload (Multer config)
│   │
│   ├── 📁 utils/                   # Utility functions
│   │   ├── jwt.js                  # Token generation
│   │   └── email.js                # Email service (Nodemailer)
│   │
│   ├── 📁 uploads/                 # Uploaded files directory
│   │   ├── avatars/                # User profile pictures
│   │   ├── courses/                # Course thumbnails/images
│   │   ├── materials/              # Course materials (PDFs, etc.)
│   │   └── portfolio/              # Portfolio media files
│   │
│   ├── 📄 server.js                # Main server entry point
│   ├── 📄 package.json             # Backend dependencies
│   ├── 📄 .env.example             # Environment variables template
│   ├── 📄 .gitignore               # Git ignore rules
│   └── 📄 .env                     # Environment configuration (gitignored)
│
└── 🎨 frontend/                    # React Frontend
    ├── 📁 public/                  # Static assets
    │   └── vite.svg                # Vite logo
    │
    ├── 📁 src/                     # Source code
    │   ├── 📁 components/          # Reusable components
    │   │   ├── 📁 layout/          # Layout components
    │   │   │   ├── Navbar.jsx      # Navigation bar
    │   │   │   └── Footer.jsx      # Site footer
    │   │   └── ProtectedRoute.jsx  # Route protection HOC
    │   │
    │   ├── 📁 pages/               # Page components
    │   │   ├── 📁 auth/            # Authentication pages
    │   │   │   ├── Login.jsx       # Login page
    │   │   │   └── Register.jsx    # Registration page
    │   │   │
    │   │   ├── 📁 dashboard/       # Student dashboard
    │   │   │   ├── Dashboard.jsx   # Main dashboard
    │   │   │   ├── EnrolledCourses.jsx  # My courses
    │   │   │   ├── PaymentHistory.jsx   # Payment history
    │   │   │   └── Profile.jsx     # Profile settings
    │   │   │
    │   │   ├── 📁 admin/           # Admin/Teacher panel
    │   │   │   ├── AdminDashboard.jsx   # Admin overview
    │   │   │   ├── ManageCourses.jsx    # Course management
    │   │   │   ├── ViewRegistrations.jsx # Student list
    │   │   │   └── PaymentReports.jsx   # Financial reports
    │   │   │
    │   │   ├── Home.jsx            # Landing page
    │   │   ├── About.jsx           # About page
    │   │   ├── Courses.jsx         # Course listing
    │   │   ├── CourseDetail.jsx    # Course details
    │   │   ├── Portfolio.jsx       # Portfolio gallery
    │   │   └── Contact.jsx         # Contact page
    │   │
    │   ├── 📁 store/               # State management (Zustand)
    │   │   └── authStore.js        # Authentication state
    │   │
    │   ├── 📁 utils/               # Utilities
    │   │   └── api.js              # Axios API client
    │   │
    │   ├── 📄 App.jsx              # Main app component
    │   ├── 📄 main.jsx             # React entry point
    │   └── 📄 index.css            # TailwindCSS styles
    │
    ├── 📄 index.html               # HTML template
    ├── 📄 vite.config.js           # Vite configuration
    ├── 📄 tailwind.config.js       # TailwindCSS config
    ├── 📄 postcss.config.js        # PostCSS config
    ├── 📄 package.json             # Frontend dependencies
    ├── 📄 .env.example             # Environment template
    ├── 📄 .gitignore               # Git ignore rules
    └── 📄 .env                     # Environment config (gitignored)
```

## 📊 File Count Summary

### Backend
- **Controllers:** 6 files (~1,450 lines)
- **Models:** 5 files (~450 lines)
- **Routes:** 6 files (~300 lines)
- **Middleware:** 2 files (~150 lines)
- **Utils:** 2 files (~250 lines)
- **Config:** 3 files (server.js, package.json, .env)
- **Total Backend:** ~24 files, ~2,600+ lines of code

### Frontend
- **Pages:** 17 files (~1,200 lines)
- **Components:** 3 files (~400 lines)
- **Store:** 1 file (~120 lines)
- **Utils:** 1 file (~40 lines)
- **Config:** 6 files (vite, tailwind, package.json, etc.)
- **Total Frontend:** ~28 files, ~1,800+ lines of code

### Documentation
- **README.md** - Client proposal (350 lines)
- **SETUP.md** - Setup guide (400 lines)
- **PROJECT_README.md** - Technical docs (250 lines)
- **DEVELOPMENT_STATUS.md** - Progress tracking (250 lines)

### Grand Total
- **~52 code files**
- **~4,400+ lines of code**
- **4 documentation files**
- **~1,250 lines of documentation**

## 🔑 Key Technologies Used

### Backend Stack
```json
{
  "runtime": "Node.js",
  "framework": "Express.js",
  "database": "MongoDB + Mongoose",
  "authentication": "JWT + bcrypt",
  "payments": "Stripe",
  "email": "Nodemailer",
  "fileUpload": "Multer",
  "validation": "express-validator"
}
```

### Frontend Stack
```json
{
  "library": "React 18",
  "bundler": "Vite",
  "routing": "React Router v6",
  "stateManagement": "Zustand",
  "styling": "TailwindCSS",
  "httpClient": "Axios",
  "notifications": "React Hot Toast",
  "icons": "React Icons",
  "mediaPlayer": "React Player",
  "payments": "Stripe Elements"
}
```

## 🎯 API Endpoints Overview

### Public Endpoints (No Auth Required)
```
GET    /api/health                  # Health check
POST   /api/auth/register           # User registration
POST   /api/auth/login              # User login
POST   /api/auth/forgot-password    # Password reset request
GET    /api/courses                 # List all courses
GET    /api/courses/:id             # Get course details
GET    /api/portfolio               # Portfolio items
```

### Protected Endpoints (Auth Required)
```
# User Management
GET    /api/auth/me                 # Get current user
PUT    /api/auth/update-profile     # Update profile
PUT    /api/auth/update-password    # Change password

# Student Dashboard
GET    /api/users/dashboard         # Dashboard data
GET    /api/users/enrolled-courses  # My courses
GET    /api/users/payment-history   # Payment history

# Enrollments
POST   /api/enrollments             # Enroll in course
GET    /api/enrollments/my-enrollments  # My enrollments

# Payments
POST   /api/payments/create-payment-intent  # Start payment
POST   /api/payments/verify-payment  # Verify payment
GET    /api/payments/my-payments    # My payments
```

### Admin/Teacher Endpoints (Role Required)
```
# Course Management
POST   /api/courses                 # Create course
PUT    /api/courses/:id             # Update course
DELETE /api/courses/:id             # Delete course
POST   /api/courses/:id/materials   # Upload materials

# Student Management
GET    /api/users                   # List all users
GET    /api/enrollments/course/:id  # Course enrollments
PUT    /api/enrollments/:id/status  # Update enrollment

# Payment Management
GET    /api/payments                # All payments
GET    /api/payments/reports/summary # Payment reports
POST   /api/payments/:id/refund     # Process refund

# Portfolio Management
POST   /api/portfolio               # Create portfolio item
PUT    /api/portfolio/:id           # Update item
DELETE /api/portfolio/:id           # Delete item
```

## 🔐 User Roles & Permissions

### Student (Default Role)
- ✅ Browse courses
- ✅ Enroll in courses
- ✅ Make payments
- ✅ Access own dashboard
- ✅ View own enrollments
- ✅ Update own profile
- ❌ Cannot create courses
- ❌ Cannot access admin panel

### Teacher
- ✅ All student permissions
- ✅ Create and edit courses
- ✅ Upload course materials
- ✅ View course enrollments
- ✅ Access payment reports
- ✅ Manage portfolio
- ❌ Cannot delete users
- ❌ Cannot process refunds

### Admin
- ✅ All permissions
- ✅ User management
- ✅ Delete any content
- ✅ Process refunds
- ✅ Full system access

## 📦 NPM Packages Used

### Backend Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "express-validator": "^7.0.1",
  "multer": "^1.4.5-lts.1",
  "nodemailer": "^6.9.7",
  "stripe": "^14.5.0"
}
```

### Frontend Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2",
  "@stripe/stripe-js": "^2.2.0",
  "@stripe/react-stripe-js": "^2.4.0",
  "react-hot-toast": "^2.4.1",
  "react-icons": "^4.12.0",
  "react-player": "^2.13.0",
  "zustand": "^4.4.7",
  "tailwindcss": "^3.3.6",
  "vite": "^5.0.8"
}
```

## 🚀 Quick Commands

### Development
```bash
# Start backend
cd backend && npm run dev

# Start frontend
cd frontend && npm run dev

# Install dependencies
cd backend && npm install
cd frontend && npm install
```

### Production Build
```bash
# Build frontend
cd frontend && npm run build

# Start backend in production
cd backend && npm start
```

## 📝 Environment Variables Required

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/music-portfolio
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=sk_test_xxx
EMAIL_USER=your@email.com
EMAIL_PASSWORD=your_password
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

---

**Project Status: 53% Complete (40/75 hours)**  
**Next: Complete frontend pages and payment integration**
