# Auth & RBAC Full-Stack App

Extracted from the `project` branch. A modular full-stack authentication and role-based access control (RBAC) application built with Express, MongoDB/Mongoose, JWT, Nodemailer, and React + Vite.

## Architecture

```text
auth-rbac-fullstack/
├── BackendJS/
│   ├── index.js               # Express app entry point (port 3000) & MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT verification (auth) and admin role guard (isAdmin)
│   ├── models/
│   │   └── userModel.js       # Mongoose User schema (name, email, password, mobile, role, resetToken)
│   └── routes/
│       ├── signUp.js          # POST /signUp, /signup
│       ├── signIn.js          # POST /signin, /signIn
│       ├── getData.js         # GET /getData (protected)
│       ├── admin.js           # GET /admin (protected + admin role)
│       ├── forgot.js          # POST /forgot, /api/forgot
│       ├── resetPass.js       # POST /reset-password/:token, /api/reset-password/:token
│       └── sendEmail.js       # Nodemailer Gmail transporter helper
└── frontend/
    ├── src/
    │   ├── App.jsx            # Page switcher (Sign in, Sign up, Reset password) + IsAdmin check
    │   ├── auth.css
    │   ├── pages/             # Signin.jsx, Signup.jsx, ResetPassword.jsx
    │   └── components/        # Signin.jsx, Signup.jsx, ResetPassword.jsx, IsAdmin.jsx
    └── package.json           # React 19, Vite, Axios, Tailwind CSS v4
```

## User Model (`BackendJS/models/userModel.js`)

| Field | Type | Notes |
| :--- | :--- | :--- |
| `name` | `String` | User's full name |
| `email` | `String` | User's email address |
| `password` | `String` | `bcryptjs` hashed password |
| `mobile` | `Number` | Mobile number |
| `role` | `String` | Enum `["admin", "user"]`, default `"user"` |
| `resetToken` | `String` | Crypto hex token for password reset |
| `resetTokenExpiry` | `Date` | Token expiration timestamp (1 hour) |

## API Endpoints (`BackendJS` on port `3000`)

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/signUp`, `/signup` | Public | Register a new user with hashed password and optional `role` |
| `POST` | `/signin`, `/signIn` | Public | Authenticate user and return a signed JWT (`email`, `role`) |
| `GET` | `/getData` | `auth` (`Authorization` header) | Returns `{ msg: "Authorized" }` for valid JWTs |
| `GET` | `/admin` | `auth` + `isAdmin` | Returns `{ msg: "Welcome Admin" }` if `role === "admin"`, else `{ msg: "VIP Only" }` |
| `POST` | `/forgot`, `/api/forgot` | Public | Generates a 1-hour `resetToken` and emails a reset link via Nodemailer |
| `POST` | `/reset-password/:token`, `/api/reset-password/:token` | Public | Validates `resetToken` & expiry, then updates the user's password |

## Setup & Running

### 1. Backend
Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017/DB`.

```bash
cd auth-rbac-fullstack/BackendJS
npm install
npm run dev
```

### 2. Frontend

```bash
cd auth-rbac-fullstack/frontend
npm install
npm run dev
```

> [!IMPORTANT]
> Before deploying to production, move hardcoded secrets (JWT secret in `middleware/auth.js` and `routes/signIn.js`, and Gmail credentials in `routes/sendEmail.js`) into environment variables.
