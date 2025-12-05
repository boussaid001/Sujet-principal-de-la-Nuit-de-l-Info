# StarConnect Authentication System

## ✅ Backend Setup Complete!

### 🚀 Backend Server
- **URL**: `http://localhost:4000`
- **Framework**: NestJS
- **Database**: MongoDB (Rayen's cluster)
- **Status**: ✅ Running

### 📡 API Endpoints

#### Register
```
POST http://localhost:4000/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "gender": "male",
  "telephone": "+1234567890",
  "schoolEstablishment": "University Name"
}
```

#### Login
```
POST http://localhost:4000/auth/login
Content-Type: application/json

{
  "email": "admin@admin.admin",
  "password": "admin@admin.admin"
}
```

### 🔐 Test Credentials

#### Admin Account
- **Email**: `admin@admin.admin`
- **Password**: `admin@admin.admin`
- **Redirects to**: `/admin`

#### Regular User
- Create via Register form
- **Redirects to**: `/home`

### 🎯 How It Works

1. **Register/Login** → Backend validates credentials
2. **JWT Token** generated and returned
3. **Token stored** in localStorage
4. **Auto-redirect** based on role:
   - `admin` → `/admin` panel
   - `user` → `/home` feed

### 📦 Frontend Integration

Both Login and Register forms now:
- ✅ Connect to backend API
- ✅ Handle validation errors
- ✅ Store JWT tokens
- ✅ Auto-redirect based on role
- ✅ Show loading states

### 🗄️ Database Schema

```typescript
User {
  firstName: string
  lastName: string
  email: string (unique)
  password: string (hashed with bcrypt)
  gender?: string
  telephone?: string
  schoolEstablishment?: string
  role: 'user' | 'admin'
  timestamps: createdAt, updatedAt
}
```

### 🔧 Environment Variables

```env
MONGODB_URI=mongodb+srv://rayenattia:tp_mern@main.dqpwamq.mongodb.net/...
JWT_SECRET=Rayen_Secret_Key_2024
JWT_EXPIRATION=7d
PORT=4000
```

### 🎉 Ready to Use!

1. Backend running on port 4000
2. Frontend running on port 3000/3001
3. Full authentication flow working
4. JWT tokens for secure sessions
5. Role-based redirects (admin/user)
