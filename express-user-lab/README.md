# Express User Lab

Extracted from the `lab1` branch. A lightweight Express lab exercise demonstrating JSON body parsing and CORS with a `POST /user` endpoint, alongside the React + Vite frontend scaffold.

## Architecture

```text
express-user-lab/
├── BackendJS/
│   ├── index.js               # Express server (PORT || 3000) with POST /user
│   ├── db/db.js               # Student Mongoose schema (unused in index.js)
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx            # Signup, Signin, and IsAdmin components
    │   └── components/
    └── package.json
```

## API Endpoints (`BackendJS` on `process.env.PORT || 3000`)

| Method | Path | Request Body | Response |
| :--- | :--- | :--- | :--- |
| `POST` | `/user` | `{ name, email }` | Logs `{ name, email }` and returns `200` `{ msg: "Successful" }` |

## Setup & Running

### 1. Backend

```bash
cd express-user-lab/BackendJS
npm install
npm run dev
```

### 2. Frontend

```bash
cd express-user-lab/frontend
npm install
npm run dev
```
