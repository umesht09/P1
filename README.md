# Full-Stack MERN Project

## Project Structure

```
P1/
├── backend/                  # Node.js + Express API
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── paymentRoutes.js
│   ├── utils/
│   │   └── jwtHelper.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── frontend/                 # React.js + Tailwind CSS
    ├── src/
    │   ├── api/
    │   │   └── api.js
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   └── Register.js
    │   ├── App.js
    │   └── index.css
    ├── .env
    ├── tailwind.config.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
# Fill in .env with your MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY
npm run dev        # starts on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm start          # starts on http://localhost:3000
```

## API Endpoints

| Method | Endpoint                        | Description            |
|--------|---------------------------------|------------------------|
| POST   | /api/auth/register              | Register new user      |
| POST   | /api/auth/login                 | Login & get JWT token  |
| POST   | /api/payment/create-payment-intent | Create Stripe payment |

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React.js, React Router v6, Tailwind CSS, Axios |
| Backend  | Node.js, Express, Mongoose, JWT, Stripe |
| Database | MongoDB                             |
