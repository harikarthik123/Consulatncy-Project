# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher) installed
- MongoDB running locally OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Install Backend Dependencies
```powershell
cd backend
npm install
```

### 2. Install Frontend Dependencies
```powershell
cd ..\frontend
npm install
```

### 3. Configure MongoDB
- **Option A (Local MongoDB)**: Make sure MongoDB is running on `localhost:27017`
- **Option B (MongoDB Atlas)**: Update `backend/.env` with your MongoDB Atlas connection string:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db
  ```

### 4. Seed Default Admin User
```powershell
cd ..\backend
npm run seed-admin
```
This creates the default admin account:
- Email: `admin@gmail.com`
- Password: `123`

### 5. Start Backend Server
```powershell
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

### 6. Start Frontend (in a new terminal)
```powershell
cd frontend
npm start
```
Frontend will run on `http://localhost:3000` and open automatically in your browser.

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. You'll see the login page
3. Try logging in with:
   - **Admin**: `admin@gmail.com` / `123`
   - Or create a new customer account via Sign Up

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod` (if local)
- Check your MongoDB URI in `backend/.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: React will prompt to use a different port

### Module Not Found
- Run `npm install` in both `backend` and `frontend` directories

## Next Steps
After successful login, you'll see the dashboard. The application is ready for you to build out the remaining features!

