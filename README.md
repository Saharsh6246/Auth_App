# AuthApp — React + Node.js + MongoDB

A full-stack authentication app with user registration, login, and an admin dashboard.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `.env` if needed (defaults shown):
```
MONGO_URI=mongodb://localhost:27017/authapp
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
ADMIN_EMAIL=admin@app.com
ADMIN_PASSWORD=Admin@1234
```

Start the server:
```bash
npm start
# or with auto-reload:
npm run dev
```

Make sure MongoDB is running:
```bash
mongod --dbpath /data/db
```

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

---

## 🔐 Admin Credentials

| Field    | Value           |
|----------|-----------------|
| Email    | admin@app.com   |
| Password | Admin@1234      |

---

## 📁 Project Structure

```
auth-app/
├── backend/
│   ├── models/User.js          # Mongoose user schema
│   ├── routes/auth.js          # Register, login, get-users endpoints
│   ├── middleware/auth.js      # JWT verification
│   ├── server.js               # Express + MongoDB setup
│   └── .env                    # Environment variables
│
└── frontend/
    └── src/
        ├── context/AuthContext.jsx   # Auth state (JWT + user)
        ├── pages/
        │   ├── Landing.jsx           # Home with Sign In / Register buttons
        │   ├── Login.jsx             # Login form
        │   ├── Register.jsx          # Registration form
        │   └── Dashboard.jsx         # User profile + Admin user table
        ├── api.js                    # Fetch wrapper
        └── index.css                 # All styles
```

## 🔒 Security Features
- Passwords hashed with **bcryptjs** (12 salt rounds)
- Auth via **JWT** tokens (7-day expiry)
- Admin check server-side via role claim in JWT
- Protected routes on both frontend and backend
