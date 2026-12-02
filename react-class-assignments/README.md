# React Class Assignments & Initial Backend

Extracted from the `master` branch. This project contains daily React class exercises and assignments organized by date, along with an initial Express + MongoDB backend prototype.

## Directory Structure

```text
react-class-assignments/
├── index.html
├── package.json               # Vite + React 19 + Tailwind CSS + React Router
├── src/
│   ├── App.jsx
│   └── Classes/
│       ├── 28 JUL /           # Component & props assignments (Q1–Q5)
│       ├── 29 JUL /           # React state/rendering assignments (Q1–Q5)
│       ├── 30 JUL /           # React Router DOM multi-page assignments (Q1–Q4)
│       ├── 3 AUG/             # Todo-List (useState), useReducer, & assignments (Q1–Q4)
│       ├── 7 AUG /            # In-class React exercises
│       └── test/              # Sandbox/test components
└── BackendJS/
    ├── index.js               # Express server with /signUp endpoint
    ├── db/db.js               # Mongoose user schema & model
    └── package.json
```

## Getting Started

### Frontend (Class Assignments)

```bash
cd react-class-assignments
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start Vite development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build

### Backend (`BackendJS/`)

Requires a local MongoDB instance running on `mongodb://127.0.0.1:27017/DB`.

```bash
cd react-class-assignments/BackendJS
npm install
npm run dev
```

#### Endpoints
- `POST /signUp` — Hashes password with `bcryptjs` and creates a user document (`name`, `email`, `password`, `mobile`) in MongoDB. Checks for duplicate `email`.
