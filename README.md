# Careloop — Healthcare Appointment & Follow-up Manager

Full-stack healthcare appointment platform with AI-powered pre/post-visit summaries, secure booking, medication reminders, email notifications, and Google Calendar integration.

## Overview

Careloop is a portfolio-ready monorepo for patients, doctors, and administrators. The client is a responsive React/Vite healthcare experience. The API is an Express/MongoDB service with JWT authentication, role authorization, server-side availability, and atomic appointment booking.

## Highlights

- JWT and BCrypt authentication with patient, doctor, and admin roles
- Doctor discovery, specialization filters, working hours, leave, and server-generated slots
- Atomic double-booking protection using validation plus a MongoDB partial unique index
- Appointments, cancellation, rescheduling, clinical notes, prescriptions, and medication model
- Modular OpenAI-compatible summaries with non-blocking fallbacks
- Non-blocking email, calendar, and reminder architecture
- Helmet, CORS, rate-limited auth, Zod validation, and centralized error handling
- Responsive React/Tailwind healthcare UI

## Architecture

```
client/  React + Vite + Tailwind + React Router
server/  Express + MongoDB/Mongoose + JWT + jobs
docs/    API, data model, LLM prompts, and system design
```

See [system design](docs/system-design.md), [API documentation](docs/api.md), [database schema](docs/database-schema.md), and [LLM prompts](docs/llm-prompts.md).

## Double-booking prevention

The server recalculates availability immediately before booking, then MongoDB atomically enforces a unique `{doctor, date, startTime}` partial index for active appointments. Concurrent requests cannot both succeed; the loser receives a `409 SLOT_ALREADY_BOOKED` response.

## Run locally

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and a strong `JWT_SECRET`.
2. Install packages: `npm install`
3. Seed development data: `npm run seed`
4. Start both applications: `npm run dev`
5. Open `http://localhost:5173`.

Demo accounts after seeding use password `Password123!`:

- `admin@careloop.test`
- `patient@careloop.test`
- `ava@careloop.test`

## Verification

Run `npm test` for slot-generation tests and `npm run build` for a production client bundle. MongoDB-backed endpoints require a configured database.

## Publish to GitHub Pages

1. Create a new GitHub repository and push these files.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. Save; GitHub will provide the live URL shortly after.

## Project structure

```
index.html   # Application structure
client/      # React frontend
server/      # API, data models, security, and jobs
docs/        # Engineering documentation
```

## Live website:https://medassist-ai.netlify.app/medassist

## Deployment

Deploy `client/` to Vercel with `npm run build --workspace client`. Deploy `server/` to Render or Railway with `npm start --workspace server`, provision MongoDB Atlas, and set all `.env.example` variables in the platform dashboard. Configure `CLIENT_URL` and `SERVER_URL` to the deployed URLs.

## Future improvements

Add OAuth token persistence for Google Calendar, a durable queue such as BullMQ for high-volume email retry, integration tests using MongoDB Memory Server, and a dedicated slot-hold TTL collection for payment-assisted workflows.
