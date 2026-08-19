# API reference

All responses use `{ success, message?, data? }`. Send `Authorization: Bearer <JWT>` for protected routes.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create user account |
| POST | `/api/auth/login` | Authenticate and receive JWT |
| GET | `/api/auth/me` | Current user |
| GET | `/api/doctors` | Active doctors |
| GET | `/api/doctors/:id/availability?date=YYYY-MM-DD` | Server-generated slots |
| POST | `/api/appointments` | Patient booking; returns 409 on conflicts |
| GET | `/api/appointments` | Role-scoped appointment list |
| POST | `/api/appointments/:id/cancel` | Cancel appointment |
| POST | `/api/appointments/:id/reschedule` | Request reschedule |
| POST | `/api/appointments/:id/complete` | Doctor completes visit and prescription |
| POST | `/api/leave` | Record leave and notify affected patients |
| GET/PUT | `/api/notifications`, `/api/notifications/:id/read` | Notifications |
