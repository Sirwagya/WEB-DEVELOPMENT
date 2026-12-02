# Student Management API

Extracted from the `student-management-api` branch. Provides an Express + MongoDB REST API for student registration, JWT authentication, and querying student records, paired with a React + Vite frontend.

## Architecture

```text
student-management-api/
├── BackendJS/
│   ├── index.js               # Express server (port 3000) & student routes
│   ├── db/
│   │   └── db.js              # Mongoose Student schema & model
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx            # Renders Signup, Signin, and IsAdmin components
    │   └── components/        # Signup.jsx, Signin.jsx, IsAdmin.jsx
    └── package.json
```

## Student Model (`BackendJS/db/db.js`)

| Field | Type | Notes |
| :--- | :--- | :--- |
| `id` | `Number` | Unique student ID |
| `name` | `String` | Student name |
| `age` | `Number` | Student age |
| `password` | `String` | `bcryptjs` hashed password |
| `course` | `String` | Enrolled course |
| `resetToken` | `String` | Optional password reset token |
| `resetTokenExpiry` | `Date` | Reset token expiration |

## API Endpoints (`BackendJS` on port `3000`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `POST` | `/students/signUp` | Register a student (`id`, `name`, `age`, `course`, `password`). Checks duplicate `id` (`409`). |
| `POST` | `/students/signIn`, `/students/signin`, `/signin` | Authenticate with `id` and `password`, returns JWT (`1d` expiry) and student profile. |
| `GET` | `/students` | Retrieve all student records. |
| `GET` | `/student/:id` | Find a single student by numeric `id` (`404` if not found). |
| `GET` | `/student?course=<name>` | Filter students by `course` query parameter (`400` if `course` is omitted). |

## Setup & Running

### 1. Backend
Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017/students`.

```bash
cd student-management-api/BackendJS
npm install
npm run dev
```

### 2. Frontend

```bash
cd student-management-api/frontend
npm install
npm run dev
```
