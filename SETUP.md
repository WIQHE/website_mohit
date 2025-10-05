# 🎵 Music Portfolio Website - Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)
- Git

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Navigate to project root
cd website_mohit

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration

#### Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
# Server
PORT=5000
NODE_ENV=development

# Database - Choose one option:
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/music-portfolio

# Option 2: MongoDB Atlas (Recommended)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/music-portfolio

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@musicportfolio.com

# Stripe Payment Gateway
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

#### Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### 3. Database Setup

#### Option A: Local MongoDB

```bash
# Install MongoDB locally
# macOS
brew install mongodb-community

# Ubuntu
sudo apt-get install mongodb

# Start MongoDB
mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Whitelist your IP address
5. Create a database user
6. Update `MONGODB_URI` in backend `.env`

### 4. Email Configuration

#### Gmail Setup

1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password:
   - Settings → Security → App passwords
   - Select "Mail" and your device
   - Copy the 16-character password
4. Use this password in `EMAIL_PASSWORD`

### 5. Payment Gateway Setup

#### Stripe Configuration

1. Sign up at [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your test API keys:
   - Developers → API keys
   - Copy "Publishable key" and "Secret key"
3. Add keys to `.env` files

#### Razorpay (Alternative for India)

1. Sign up at [Razorpay](https://razorpay.com)
2. Get API keys from dashboard
3. Update payment controller to use Razorpay

### 6. Run the Application

#### Terminal 1: Backend Server

```bash
cd backend
npm run dev
```

Backend will run on: `http://localhost:5000`

#### Terminal 2: Frontend App

```bash
cd frontend
npm run dev
```

Frontend will run on: `http://localhost:3000`

## 🔧 Development Workflow

### Backend Structure

```
backend/
├── controllers/      # Business logic
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── middleware/      # Auth, upload, etc.
├── utils/           # Helper functions
└── server.js        # Main entry point
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/  # Reusable components
│   ├── pages/       # Page components
│   ├── store/       # State management (Zustand)
│   ├── utils/       # API client
│   ├── App.jsx      # Main app component
│   └── main.jsx     # Entry point
└── public/          # Static assets
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-profile` - Update profile
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password/:token` - Reset password

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create course (Teacher/Admin)
- `PUT /api/courses/:id` - Update course (Teacher/Admin)
- `DELETE /api/courses/:id` - Delete course (Teacher/Admin)

### Enrollments
- `POST /api/enrollments` - Enroll in course
- `GET /api/enrollments/my-enrollments` - Get user enrollments
- `GET /api/enrollments/course/:courseId` - Get course enrollments (Teacher)

### Payments
- `POST /api/payments/create-payment-intent` - Create payment
- `POST /api/payments/verify-payment` - Verify payment
- `GET /api/payments/my-payments` - Get user payments
- `GET /api/payments/reports/summary` - Payment reports (Teacher)

### Portfolio
- `GET /api/portfolio` - Get all portfolio items
- `POST /api/portfolio` - Create portfolio item (Teacher)
- `PUT /api/portfolio/:id` - Update portfolio item (Teacher)
- `DELETE /api/portfolio/:id` - Delete portfolio item (Teacher)

## 👤 User Roles

### Student (Default)
- Browse and enroll in courses
- Make payments
- Access enrolled course materials
- View payment history
- Update profile

### Teacher
- All student permissions
- Create and manage courses
- Upload course materials
- View enrollments
- Access payment reports
- Manage portfolio

### Admin
- All permissions
- Manage users
- Delete any content
- Process refunds
- View all analytics

## 🧪 Testing

### Create Test Accounts

```bash
# After starting the backend, you can register accounts directly through the API or frontend
```

### Test Data

You can seed the database with test data by creating a seed script:

```bash
cd backend
node seed.js  # Create this script to add test courses, users, etc.
```

## 🚀 Deployment

### Backend Deployment (Render/Heroku)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy on Render**
   - Go to [Render](https://render.com)
   - Create new Web Service
   - Connect GitHub repository
   - Set build command: `cd backend && npm install`
   - Set start command: `cd backend && npm start`
   - Add environment variables from `.env`

### Frontend Deployment (Vercel/Netlify)

1. **Deploy on Vercel**
```bash
cd frontend
npm install -g vercel
vercel
```

2. **Or Deploy on Netlify**
   - Go to [Netlify](https://netlify.com)
   - Import from GitHub
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/dist`
   - Add environment variables

### MongoDB Atlas (Production)

1. Create production cluster
2. Update connection string
3. Whitelist deployment server IPs

## 🔒 Security Checklist

- [x] Environment variables configured
- [ ] Strong JWT secret set
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] File upload size limits set
- [ ] HTTPS enabled in production
- [ ] Database backups scheduled

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [TailwindCSS Documentation](https://tailwindcss.com/)

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongod --version

# Verify connection string in .env
```

**Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend Issues

**Module Not Found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API Connection Error**
```bash
# Verify VITE_API_URL in .env
# Check backend is running on correct port
```

## 📞 Support

For issues or questions:
- Check the README.md file
- Review error logs in terminal
- Verify all environment variables are set correctly

---

**Happy Coding! 🎵**
