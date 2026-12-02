# WEB_DEVELOPMENT

This repository consolidates all projects and class exercises from the repository's Git branches into dedicated, descriptively named folders on `main`, with full documentation for each project.

> [!NOTE]
> All original Git branches (`master`, `project`, `student-management-api`, `lab1`, `twilio`) remain intact in Git history.

## Projects Overview

| Folder | Source Branch | Description | Tech Stack |
| :--- | :--- | :--- | :--- |
| [`react-class-assignments/`](./react-class-assignments/README.md) | `master` | React class assignments (dated July–August) + initial Express/MongoDB backend | React 19, Vite, Tailwind CSS, React Router, Express 5, MongoDB |
| [`auth-rbac-fullstack/`](./auth-rbac-fullstack/README.md) | `project` | Modular full-stack Authentication & Role-Based Access Control (RBAC) app with JWT & password reset via email | Express 5, MongoDB/Mongoose, JWT, bcryptjs, Nodemailer, React 19, Vite |
| [`auth-twilio-otp/`](./auth-twilio-otp/README.md) | `twilio` | Full-stack Auth app extended with Twilio SMS OTP route (`/send-otp`) | Express 5, Twilio SDK, JWT, bcryptjs, Nodemailer, React 19, Vite |
| [`student-management-api/`](./student-management-api/README.md) | `student-management-api` | Student Management REST API (sign-up, sign-in, list, search by ID or course) + React auth UI | Express 5, MongoDB/Mongoose, JWT, bcryptjs, React 19, Vite |
| [`express-user-lab/`](./express-user-lab/README.md) | `lab1` | Minimal Express lab exercise (`POST /user`) + React auth UI | Express 5, CORS, React 19, Vite |

## Repository Structure

```text
WEB_DEVELOPMENT/
├── README.md                    # Repository overview (this file)
├── react-class-assignments/     # Class assignments & early backend (branch: master)
├── auth-rbac-fullstack/         # Modular Auth + RBAC + Email Reset app (branch: project)
├── auth-twilio-otp/             # Auth app + Twilio SMS OTP integration (branch: twilio)
├── student-management-api/      # Student CRUD/auth API + frontend (branch: student-management-api)
└── express-user-lab/            # Minimal Express POST /user lab (branch: lab1)
```

## Quick Start

Each project folder is self-contained with its own `package.json` (and `BackendJS/` / `frontend/` subdirectories where applicable). `node_modules` are excluded from the repository—install dependencies inside the project you want to run:

```bash
# Example: running the modular auth project
cd auth-rbac-fullstack/BackendJS
npm install
npm run dev

# In a separate terminal, start its frontend
cd auth-rbac-fullstack/frontend
npm install
npm run dev
```

See each project's `README.md` for specific endpoints, database requirements, and configuration notes.
