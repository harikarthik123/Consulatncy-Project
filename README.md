# Ecommerce Platform - Electronics & Computer Store

A full-stack ecommerce web application with role-based authentication (Admin & Customer) for selling Computers, Laptops, PC Components, and CCTV Cameras.

## Features

### Authentication
- JWT-based secure authentication
- Role-based access control (Admin & Customer)
- Protected routes
- Default admin account: `admin@gmail.com` / `123`

### Admin Features (Coming Soon)
- Product Management
- CCTV Configuration Management
- Order Management
- User Management
- Analytics & Reports

### Customer Features (Coming Soon)
- Product Browsing
- 3D Product View
- Shopping Cart
- CCTV Room Visualization
- Orders & Payments

## Tech Stack

- **Frontend**: React, React Router, React Three Fiber
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Update `.env` file in root directory with your MongoDB URI and JWT secret

4. Seed default admin user:
```bash
npm run seed-admin
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Default Admin Credentials

- **Email**: admin@gmail.com
- **Password**: 123

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `GET /api/auth/admin-check` - Check admin access (Admin only)

## Project Structure

```
.
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seedAdmin.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── App.js
│   └── package.json
├── .env
└── README.md
```

## Development

- Backend runs on port 5000
- Frontend runs on port 3000
- Make sure MongoDB is running before starting the backend

## License

ISC

