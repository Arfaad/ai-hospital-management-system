# MASTER PROMPT: AI Hospital Management System — Prototype (Phase 1, No AI)

Copy everything below this line into your AI coding tool (Claude Code, Cursor, etc.) as the initial project instruction.

---

## Role

You are a senior full-stack engineer. Build a **working prototype** of a Hospital Management System. This is Phase 1 of a larger design — **do not implement any AI/RAG features, vector search, billing, pharmacy, laboratory, admission/bed, medical documents, analytics, notifications, or audit logging.** Those come in later phases. Keep the codebase clean and structured so those modules can be added later without refactoring what you build now.

## Scope for this prototype (ONLY these 6 modules)

1. **Auth** — register, login, JWT-based authentication, role-based authorization
2. **Patient** — patient profile, allergies, emergency contacts, insurance
3. **Doctor** — doctor profile, availability
4. **Department** — department CRUD
5. **Appointment** — booking, status management, conflict detection
6. **Consultation** — doctor writes up a consultation (with vitals), which produces a medical record entry

**Roles supported in this prototype:** `ADMIN`, `DOCTOR`, `PATIENT` only. (Nurse, Lab Technician, Pharmacist, Receptionist roles are deferred to later phases — do not build UI or endpoints for them yet, but design the `roles` table so more roles can be added later without a schema change.)

---

## Tech Stack

**Backend**
- Python 3.11+
- FastAPI
- SQLAlchemy 2.x (ORM)
- Pydantic v2 (schemas/validation)
- SQLite, file-based (`./data/aihms.db`) — no Docker, no external DB server needed. Data persists between restarts. SQLAlchemy makes swapping to PostgreSQL later a config change, not a rewrite.
- `python-jose` for JWT
- `passlib[bcrypt]` for password hashing
- `alembic` for migrations (optional but recommended so schema changes are tracked)
- `uvicorn` as the dev server
- Auto-generated interactive API docs via FastAPI's built-in Swagger UI (`/docs`) and ReDoc (`/redoc`) — no extra setup needed

**Frontend**
- React 18 (Vite)
- Tailwind CSS
- Axios
- React Router 6
- React Hook Form
- React Query (TanStack Query)

**Nothing needs Docker for this phase.** Backend runs with `uvicorn app.main:app --reload`, frontend with `npm run dev`.

---

## Database Schema (build exactly these tables via SQLAlchemy models)

### auth
- `users` (id, uuid, username, email, password_hash, first_name, last_name, phone, avatar_url, is_active, is_email_verified, last_login_at, created_at, updated_at)
- `roles` (id, name, description, created_at) — seed: `ROLE_ADMIN`, `ROLE_DOCTOR`, `ROLE_PATIENT`
- `user_roles` (user_id FK, role_id FK) — composite PK
- `refresh_tokens` (id, user_id FK, token, expires_at, is_revoked, created_at)

### patient
- `patients` (id, patient_id [format PAT-YYYY-NNNNN], user_id FK unique, date_of_birth, gender, blood_group, marital_status, occupation, address_line1, address_line2, city, state, pincode, country default 'India', registration_date, status default ACTIVE, notes, created_at, updated_at)
- `patient_allergies` (id, patient_id FK, allergy, severity [MILD/MODERATE/SEVERE], notes, created_at)
- `emergency_contacts` (id, patient_id FK, name, relationship, phone, email, is_primary, created_at)
- `patient_insurance` (id, patient_id FK unique, provider, policy_number, group_number, coverage_type, valid_from, valid_until, max_coverage, created_at, updated_at)

### department
- `departments` (id, name unique, code unique, description, head_doctor_id FK nullable, floor, phone_ext, is_active, created_at, updated_at)

### doctor
- `doctors` (id, doctor_id [format DOC-NNNNN], user_id FK unique, department_id FK, specialization, qualification, experience_years, license_number unique, consultation_fee, bio, status default ACTIVE, created_at, updated_at)
- `doctor_availability` (id, doctor_id FK, day_of_week, start_time, end_time, max_patients default 20, is_active) — unique (doctor_id, day_of_week, start_time)

### appointment
- `appointments` (id, appointment_id [format APT-NNNNNN], patient_id FK, doctor_id FK, department_id FK, appointment_date, appointment_time, end_time, reason, status default SCHEDULED [SCHEDULED/CONFIRMED/IN_PROGRESS/COMPLETED/CANCELLED/NO_SHOW], type default IN_PERSON [IN_PERSON/FOLLOW_UP/EMERGENCY], notes, cancelled_reason, created_at, updated_at)

### consultation
- `consultations` (id, consultation_id [format CON-NNNNNN], appointment_id FK unique, patient_id FK, doctor_id FK, consultation_date, chief_complaint, history_present, examination, diagnosis, diagnosis_code, treatment_plan, doctor_notes, follow_up_date, follow_up_notes, vitals_bp, vitals_pulse, vitals_temp, vitals_weight, vitals_height, vitals_spo2, status default IN_PROGRESS, created_at, updated_at)
- `medical_records` (id, patient_id FK, consultation_id FK, record_type, title, description, record_date, created_by FK users, created_at) — auto-created when a consultation is finalized

Use an `id_generator` util that pads a sequence number for the formatted human-readable IDs (`PAT-2026-00142`, `DOC-00102`, etc.) — fine to implement with a simple DB-backed counter or `MAX(id)+1` lookup for the prototype.

---

## Backend Project Structure

```
app/
├── main.py                 (FastAPI app instance, router registration, CORS)
├── core/
│   ├── config.py           (settings via pydantic-settings)
│   ├── security.py         (JWT create/verify, password hashing)
│   └── database.py         (SQLAlchemy engine/session)
├── common/
│   ├── schemas.py          (ApiResponse, PagedResponse, ErrorResponse)
│   ├── exceptions.py       (custom exceptions + exception handlers)
│   ├── deps.py             (get_current_user, require_role, is_owner helpers)
│   └── utils.py            (id_generator, date helpers)
├── auth/                   (models.py, schemas.py, router.py, service.py)
├── patient/                (models.py, schemas.py, router.py, service.py)
├── doctor/                 (models.py, schemas.py, router.py, service.py)
├── department/             (models.py, schemas.py, router.py, service.py)
├── appointment/            (models.py, schemas.py, router.py, service.py)
└── consultation/           (models.py, schemas.py, router.py, service.py)
alembic/                    (migrations, if used)
data/                       (aihms.db lives here)
```

Every list endpoint should support pagination via `page`/`size` query params. Every response wrapped in a standard envelope:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { },
  "timestamp": "2026-08-26T10:42:00"
}
```

Use FastAPI's dependency injection for DB sessions and auth (`Depends(get_db)`, `Depends(get_current_user)`, `Depends(require_role("ADMIN"))`).

---

## REST API Endpoints (build exactly these — no more, no less, for this phase)

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/auth/register | PUBLIC |
| POST | /api/v1/auth/login | PUBLIC |
| POST | /api/v1/auth/refresh-token | PUBLIC |
| POST | /api/v1/auth/logout | AUTHENTICATED |
| PUT | /api/v1/auth/change-password | AUTHENTICATED |
| GET | /api/v1/auth/me | AUTHENTICATED |
| PUT | /api/v1/auth/profile | AUTHENTICATED |

### Patient
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/patients | ADMIN |
| GET | /api/v1/patients | ADMIN, DOCTOR |
| GET | /api/v1/patients/{id} | ADMIN, DOCTOR, PATIENT(own) |
| PUT | /api/v1/patients/{id} | ADMIN, PATIENT(own) |
| DELETE | /api/v1/patients/{id} | ADMIN |
| GET | /api/v1/patients/{id}/medical-history | ADMIN, DOCTOR, PATIENT(own) |
| GET | /api/v1/patients/search | ADMIN, DOCTOR |
| POST/GET/DELETE | /api/v1/patients/{id}/allergies | ADMIN, DOCTOR (write), + PATIENT(own) read |
| POST/GET | /api/v1/patients/{id}/emergency-contacts | ADMIN, PATIENT(own) |
| PUT/GET | /api/v1/patients/{id}/insurance | ADMIN, PATIENT(own) |

### Doctor
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/doctors | ADMIN |
| GET | /api/v1/doctors | ALL AUTHENTICATED |
| GET | /api/v1/doctors/{id} | ALL AUTHENTICATED |
| PUT | /api/v1/doctors/{id} | ADMIN, DOCTOR(own) |
| DELETE | /api/v1/doctors/{id} | ADMIN |
| GET/PUT | /api/v1/doctors/{id}/availability | ALL read, ADMIN+DOCTOR(own) write |
| GET | /api/v1/doctors/{id}/appointments | ADMIN, DOCTOR(own) |
| GET | /api/v1/doctors/department/{deptId} | ALL AUTHENTICATED |
| GET | /api/v1/doctors/search | ALL AUTHENTICATED |

### Department
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/departments | ADMIN |
| GET | /api/v1/departments | ALL AUTHENTICATED |
| GET | /api/v1/departments/{id} | ALL AUTHENTICATED |
| PUT | /api/v1/departments/{id} | ADMIN |
| DELETE | /api/v1/departments/{id} | ADMIN |
| GET | /api/v1/departments/{id}/doctors | ALL AUTHENTICATED |

### Appointment
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/appointments | ADMIN, PATIENT(own) |
| GET | /api/v1/appointments | ADMIN |
| GET | /api/v1/appointments/{id} | ADMIN, DOCTOR, PATIENT(own) |
| PUT | /api/v1/appointments/{id} | ADMIN |
| PUT | /api/v1/appointments/{id}/status | ADMIN, DOCTOR |
| PUT | /api/v1/appointments/{id}/cancel | ADMIN, PATIENT(own) |
| GET | /api/v1/appointments/patient/{patientId} | ADMIN, DOCTOR, PATIENT(own) |
| GET | /api/v1/appointments/doctor/{doctorId} | ADMIN, DOCTOR(own) |
| GET | /api/v1/appointments/today | ADMIN, DOCTOR |
| GET | /api/v1/appointments/available-slots | ALL AUTHENTICATED |

### Consultation
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/consultations | DOCTOR |
| GET | /api/v1/consultations/{id} | ADMIN, DOCTOR, PATIENT(own) |
| PUT | /api/v1/consultations/{id} | DOCTOR(own) |
| GET | /api/v1/consultations/patient/{patientId} | ADMIN, DOCTOR, PATIENT(own) |
| GET | /api/v1/consultations/doctor/{doctorId} | ADMIN, DOCTOR(own) |
| GET | /api/v1/medical-records/patient/{patientId} | ADMIN, DOCTOR, PATIENT(own) |

---

## Security Requirements

- JWT access token (15 min expiry) + refresh token (7 day expiry), stored per the `refresh_tokens` table.
- FastAPI `OAuth2PasswordBearer`-style dependency reading the `Authorization: Bearer` header, validating via `python-jose`.
- Role-based authorization via a `require_role(*roles)` dependency, plus an `is_owner(...)` helper for "own data only" rules (patients can only see their own record, doctors can only edit their own consultations/availability).
- Passwords hashed with bcrypt via `passlib`.
- Global exception handlers (FastAPI `@app.exception_handler`) returning the consistent response envelope with proper HTTP status codes (400, 401, 403, 404, 409, 500).
- Enable CORS for the frontend's dev origin (`http://localhost:5173` for Vite).

---

## Frontend Scope

Build **three role-based views only**: Admin, Doctor, Patient. No Nurse/Lab/Pharmacist/Receptionist UI yet.

**Shared**
- Login / Register pages
- `AuthContext` (JWT storage, auto-attach to Axios, auto-refresh on 401)
- Protected route wrapper that redirects based on role
- Basic responsive layout with a sidebar nav that changes per role

**Admin views**
- Dashboard (simple counts: total patients, total doctors, today's appointments — computed client-side from list endpoints, no analytics module yet)
- Patients: list, search, create, view, edit
- Doctors: list, create, view, edit, manage availability
- Departments: list, create, edit
- Appointments: list all, filter by status/date

**Doctor views**
- My appointments (today + upcoming)
- My availability (view/edit)
- Patient list (read-only, for patients they've seen)
- Start/continue a consultation from an appointment (form with chief complaint, vitals, diagnosis, treatment plan)
- View a patient's medical history

**Patient views**
- My profile (edit own info, allergies, emergency contacts, insurance)
- Book an appointment (pick department → doctor → available slot)
- My appointments (upcoming/past, cancel option)
- My medical history / past consultations (read-only)

---

## Explicitly Out of Scope (do not build)

- AI chat / RAG / embeddings / vector search
- Billing, invoices, payments
- Pharmacy, medicines, prescriptions, dispensing
- Laboratory tests/reports
- Admissions, rooms, beds
- Medical document upload (file storage)
- Analytics/dashboard beyond simple counts described above
- Notifications system
- Audit logging
- Nurse, Lab Technician, Pharmacist, Receptionist roles/UI
- PostgreSQL/Docker (deferred until you're ready to move past the prototype)

---

## Build Order (follow this sequence)

1. FastAPI project scaffold (`uvicorn`, SQLAlchemy engine pointed at `./data/aihms.db`, CORS, common response/exception scaffolding)
2. Auth module end-to-end (models → schemas → service → router → JWT deps) + seed 3 roles + one seed ADMIN user
3. Department module (simplest CRUD, validates your pattern before repeating it)
4. Patient module (incl. allergies, emergency contacts, insurance sub-resources)
5. Doctor module (incl. availability)
6. Appointment module (incl. slot conflict detection logic)
7. Consultation module (incl. auto-creating a `medical_records` row on save)
8. Manual pass through `/docs` (Swagger UI) to verify every endpoint and role restriction
9. React scaffold (Vite + Tailwind) + AuthContext + protected routing
10. Admin pages → Doctor pages → Patient pages, in that order
11. Manual end-to-end walkthrough: register a patient → admin creates a doctor & department → patient books appointment → doctor completes consultation → patient sees it in their history

## Acceptance Criteria for "prototype done"

- [ ] Can register/login as Admin, Doctor, Patient and get a valid JWT with correct role
- [ ] Admin can create departments and doctors
- [ ] Patient can self-register, edit their profile, and book an appointment against a real doctor's availability
- [ ] Double-booking the same doctor/slot is rejected
- [ ] Doctor can see their appointments and complete a consultation
- [ ] Completing a consultation creates a queryable medical record
- [ ] Patient can view their own history but gets a 403 on another patient's data
- [ ] `aihms.db` persists data across backend restarts
- [ ] Swagger UI at `/docs` documents all endpoints above

---

## Questions to ask me before you start (if anything is unclear)

- Should I seed demo data (a few departments, doctors, patients) so the app is testable immediately, or start empty?
- Any preferred port numbers / naming conventions?
- Should "available slots" be computed purely from `doctor_availability` minus existing `appointments`, or do you want a simpler fixed slot list for now?
