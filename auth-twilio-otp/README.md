# Auth + Twilio SMS OTP

Extracted from the `twilio` branch (including the latest working-tree Twilio OTP integration). Extends the [`auth-rbac-fullstack`](../auth-rbac-fullstack/README.md) authentication & RBAC application with a Twilio SMS OTP endpoint.

## What's Added Beyond `auth-rbac-fullstack/`

- **`BackendJS/routes/twilio.js`** — Initializes the Twilio SDK client and exports `createMessage()` to send an SMS via `client.messages.create()`.
- **`BackendJS/routes/otp.js`** — Express router exposing `POST /send-otp` to trigger `createMessage()`.
- **`BackendJS/index.js`** — Mounts the OTP router (`app.use(twilio)`). Note: MongoDB connection is currently commented out in `index.js` for standalone Twilio testing.
- **`BackendJS/package.json`** — Adds `"twilio": "^6.1.2"`.

## API Endpoints (`BackendJS` on port `3000`)

Includes all endpoints from [`auth-rbac-fullstack`](../auth-rbac-fullstack/README.md) plus:

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/send-otp` | Public | Sends an SMS message via Twilio and responds `"OTP sent successfully"` |

## Setup & Running

### 1. Backend

Create a `.env` file (or export environment variables) using `BackendJS/.env.example` as a template:

```bash
export TWILIO_ACCOUNT_SID="your_twilio_account_sid"
export TWILIO_AUTH_TOKEN="your_twilio_auth_token"
export TWILIO_FROM_NUMBER="+1234567890"
export TWILIO_TO_NUMBER="+1234567890"
```

Then install dependencies and start the server:

```bash
cd auth-twilio-otp/BackendJS
npm install
npm run dev
```

> [!NOTE]
> If you also want to test the MongoDB-backed auth routes (`/signUp`, `/signIn`, `/forgot`, `/reset-password/:token`), uncomment the `mongoose.connect(...)` block in `BackendJS/index.js` and ensure MongoDB is running on `mongodb://127.0.0.1:27017/DB`.

### 2. Frontend

```bash
cd auth-twilio-otp/frontend
npm install
npm run dev
```

> [!WARNING]
> `BackendJS/routes/twilio.js` and `BackendJS/routes/sendEmail.js` contain hardcoded credentials for local testing. Replace them with environment variables (`process.env.TWILIO_ACCOUNT_SID`, `process.env.TWILIO_AUTH_TOKEN`, etc.) before pushing to a public repository.
