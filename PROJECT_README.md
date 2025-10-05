# Music Portfolio Website

A full-stack web application for music education featuring course management, student enrollment, payment processing, and admin dashboard.

## 🎯 Features

### For Students
- Browse and search courses
- Secure registration and login
- Enroll in courses with integrated payments
- Personal dashboard
- Access course materials
- Track payment history
- View enrolled courses

### For Teachers/Admins
- Admin dashboard
- Create and manage courses
- Upload course materials
- View student registrations
- Payment reports and analytics
- Portfolio management

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Stripe Payment Integration
- Nodemailer for emails
- Multer for file uploads

### Frontend
- React 18
- React Router v6
- Zustand (State Management)
- TailwindCSS
- Axios
- React Hot Toast

## 📦 Project Structure

```
website_mohit/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── README.md
└── SETUP.md
```

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed installation and configuration instructions.

### Basic Setup

1. **Install Dependencies**
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

2. **Configure Environment**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

3. **Run Development Servers**
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev
```

## 📸 Screenshots

*(Add screenshots of your application here)*

## 🔑 Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `STRIPE_SECRET_KEY` - Stripe API key
- `EMAIL_USER` - Email for notifications
- `EMAIL_PASSWORD` - Email app password

### Frontend (.env)
- `VITE_API_URL` - Backend API URL
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Course Endpoints
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (Auth required)
- `GET /api/courses/:id` - Get course details
- `PUT /api/courses/:id` - Update course (Auth required)
- `DELETE /api/courses/:id` - Delete course (Auth required)

### Payment Endpoints
- `POST /api/payments/create-payment-intent` - Create payment
- `POST /api/payments/verify-payment` - Verify payment
- `GET /api/payments/my-payments` - Get user payments

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## 🚢 Deployment

### Backend (Render/Heroku)
1. Push to GitHub
2. Connect repository to Render/Heroku
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push to GitHub
2. Import project to Vercel/Netlify
3. Set build command: `npm run build`
4. Set environment variables
5. Deploy

## 📊 Database Schema

### User Schema
- name, email, password (hashed)
- role (student/teacher/admin)
- enrolledCourses[]
- timestamps

### Course Schema
- title, description, category
- price, duration, schedule
- teacher (ref: User)
- materials[], syllabus[]
- enrolledStudents count
- timestamps

### Enrollment Schema
- student (ref: User)
- course (ref: Course)
- payment (ref: Payment)
- status, progress
- timestamps

### Payment Schema
- user (ref: User)
- course (ref: Course)
- amount, currency
- paymentMethod, paymentStatus
- transactionId
- timestamps

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Your Name**

## 🙏 Acknowledgments

- Express.js community
- React community
- MongoDB
- Stripe
- TailwindCSS

---

**Made with ❤️ for music education**
