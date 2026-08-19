# Database schema

- **User**: identity, BCrypt password hash, role, active status.
- **DoctorProfile / PatientProfile**: role-specific details and scheduling configuration.
- **Appointment**: patient, doctor, date/times, status, symptoms, AI summaries, notes, and integration status. A partial unique compound index protects each active doctor/date/start-time slot.
- **DoctorLeave**: immutable leave date with affected appointment references.
- **Prescription / Medication**: clinical plan, medicine frequency, and reminder timestamp.
- **Notification**: in-app/email delivery state and retry count.
- **CalendarEvent**: external calendar event ID and integration state.
