# AI Hospital Management System — Phase 1 Prototype

Build a working prototype with 6 modules (Auth, Patient, Doctor, Department, Appointment, Consultation) using FastAPI + React, with a distinctive, non-templated UI featuring light/dark mode.

## Design Direction (per SKILL.md)

### Subject & Audience
A hospital management platform used by **three roles**: administrators running daily operations, doctors managing consultations, and patients booking visits and reviewing their records. The page's job: make clinical workflows feel calm, organized, and trustworthy — not sterile-corporate.

### Design Plan

**Palette (6 named values, distinct from generic "medical blue"):**
- `Ink` — `#1B1F2A` (near-black with blue undertone — primary text, dark surfaces)
- `Paper` — `#F7F5F0` (warm off-white — light mode background, avoids clinical sterility)
- `Sage` — `#4A7C6F` (muted green — primary accent, evokes care without screaming "hospital")
- `Copper` — `#C4835A` (warm metallic — secondary accent, highlights, active states)
- `Slate` — `#6B7280` (neutral mid-gray — secondary text, borders)
- `Rose` — `#D94F5C` (desaturated red — errors, urgent badges, cancellation)

**Dark mode transforms:** `Ink` becomes background, `Paper` becomes text, `Sage` stays the anchor, `Copper` lightens slightly for contrast.

**Typography:**
- Display: **DM Serif Display** — warm, approachable serif with character. Used sparingly: page titles, dashboard welcome, empty states.
- Body: **Inter** — workhorse variable sans-serif with excellent readability at all sizes. All UI text, labels, form fields.
- Monospace: **JetBrains Mono** — for patient IDs, appointment codes, medical data readouts.

**Layout concept:**
- No heavy sidebar. Instead: a compact **rail navigation** (icons + labels on hover/expand) on the left, ~64px collapsed / ~220px expanded.
- Main content uses a **card-based grid** with generous whitespace.
- Doctor consultation form uses a **split-pane** layout: patient summary pinned on the left, consultation form scrolling on the right.
- Appointment booking is a **stepped flow** (Department → Doctor → Slot → Confirm) rather than a single long form.

**Signature element:**
The **patient ID badge** — a small, typographically distinct component that appears throughout the system. Uses JetBrains Mono, a subtle left border in Sage, and a micro-animation on hover that reveals the full ID. This becomes the visual thread tying patient data together across every view.

**Light/Dark toggle:**
- Positioned in the nav rail header area, next to user avatar.
- Smooth CSS transition (200ms) on background/text colors.
- Persisted to localStorage with `prefers-color-scheme` as default.
- Uses CSS custom properties for all theme values.

### What makes this NOT look AI-generated:
1. No hero gradient banner. Dashboard opens with a **quiet text greeting** and role-specific summary cards.
2. No numbered step markers (01/02/03) decorating sections — we use them only in the appointment booking flow where sequence actually matters.
3. Asymmetric card layouts — not a perfect 3-column grid everywhere. The dashboard mixes stat cards (small), today's appointments (wide), and a quick-actions panel (tall).
4. Color is restrained: Sage and Copper appear in specific, purposeful places (active nav, status badges, CTA buttons), not smeared across gradients.
5. Micro-copy is specific and functional, not aspirational ("Book an appointment" not "Start your healthcare journey").

---

## Proposed Changes

### Backend — FastAPI (Python)

#### [NEW] `backend/requirements.txt`
All Python dependencies (fastapi, uvicorn, sqlalchemy, pydantic, python-jose, passlib, etc.)

#### [NEW] `backend/app/main.py`
FastAPI app instance, CORS configuration, router registration, exception handlers.

#### [NEW] `backend/app/core/config.py`
Pydantic settings: DB path, JWT secret, token expiry, etc.

#### [NEW] `backend/app/core/database.py`
SQLAlchemy engine pointing at `./data/aihms.db`, session factory, Base model.

#### [NEW] `backend/app/core/security.py`
JWT creation/verification, password hashing with bcrypt.

#### [NEW] `backend/app/common/schemas.py`
`ApiResponse`, `PagedResponse`, `ErrorResponse` — standard envelope.

#### [NEW] `backend/app/common/exceptions.py`
Custom exceptions (`ResourceNotFound`, `DuplicateResource`, `Unauthorized`, `Forbidden`) + FastAPI exception handlers.

#### [NEW] `backend/app/common/deps.py`
`get_db`, `get_current_user`, `require_role()`, `is_owner()` dependency helpers.

#### [NEW] `backend/app/common/utils.py`
`generate_patient_id()`, `generate_doctor_id()`, etc.

#### [NEW] `backend/app/auth/` (models.py, schemas.py, router.py, service.py)
User, Role, UserRole, RefreshToken models. Register, login, refresh, logout, change-password, profile endpoints. Seeds 3 roles + 1 admin user.

#### [NEW] `backend/app/department/` (models.py, schemas.py, router.py, service.py)
Department CRUD with role-based access.

#### [NEW] `backend/app/patient/` (models.py, schemas.py, router.py, service.py)
Patient CRUD, allergies, emergency contacts, insurance sub-resources. PAT-YYYY-NNNNN ID generation.

#### [NEW] `backend/app/doctor/` (models.py, schemas.py, router.py, service.py)
Doctor CRUD, availability management, DOC-NNNNN ID generation.

#### [NEW] `backend/app/appointment/` (models.py, schemas.py, router.py, service.py)
Appointment booking with slot conflict detection, status management, available-slots computation.

#### [NEW] `backend/app/consultation/` (models.py, schemas.py, router.py, service.py)
Consultation creation (with vitals), auto-creates medical_records entry on finalization.

#### [NEW] `backend/seed_data.py`
Seeds demo departments, doctors, patients so the app is testable immediately.

---

### Frontend — React + Vite + Tailwind

#### [NEW] `frontend/package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`
Project scaffold with all dependencies.

#### [NEW] `frontend/src/index.css`
CSS custom properties for the dual-theme system (Ink/Paper/Sage/Copper/Slate/Rose), Google Fonts imports.

#### [NEW] `frontend/src/App.jsx`
React Router setup with protected routes, theme provider wrapping.

#### [NEW] `frontend/src/context/AuthContext.jsx`
JWT storage, auto-attach to Axios, auto-refresh on 401, role detection.

#### [NEW] `frontend/src/context/ThemeContext.jsx`
Light/dark mode state, localStorage persistence, `prefers-color-scheme` detection.

#### [NEW] `frontend/src/api/client.js`
Axios instance with interceptors for JWT and 401 handling.

#### [NEW] `frontend/src/api/*.js`
Service modules: `auth.js`, `patients.js`, `doctors.js`, `departments.js`, `appointments.js`, `consultations.js`.

#### [NEW] `frontend/src/components/layout/`
- `RailNav.jsx` — compact icon-based sidebar with expand on hover/click
- `TopBar.jsx` — page title, breadcrumbs, theme toggle, user menu
- `AppLayout.jsx` — main layout shell combining rail nav + content area

#### [NEW] `frontend/src/components/ui/`
Reusable components: `Button`, `Card`, `Badge`, `Modal`, `DataTable`, `StatusBadge`, `PatientIdBadge`, `ThemeToggle`, `EmptyState`, `LoadingSpinner`, `FormField`, `StepIndicator`.

#### [NEW] `frontend/src/pages/auth/`
`LoginPage.jsx`, `RegisterPage.jsx` — clean, centered forms.

#### [NEW] `frontend/src/pages/admin/`
- `AdminDashboard.jsx` — greeting + asymmetric stat cards + today's appointments + quick actions
- `PatientList.jsx`, `PatientCreate.jsx`, `PatientView.jsx`, `PatientEdit.jsx`
- `DoctorList.jsx`, `DoctorCreate.jsx`, `DoctorView.jsx`, `DoctorEdit.jsx`
- `DepartmentList.jsx`, `DepartmentCreate.jsx`, `DepartmentEdit.jsx`
- `AppointmentList.jsx`

#### [NEW] `frontend/src/pages/doctor/`
- `DoctorDashboard.jsx` — today's appointments, upcoming schedule
- `MyAvailability.jsx` — view/edit weekly schedule
- `MyPatients.jsx` — read-only list of patients seen
- `ConsultationForm.jsx` — split-pane: patient info left, consultation form right
- `PatientHistory.jsx` — chronological medical records

#### [NEW] `frontend/src/pages/patient/`
- `PatientDashboard.jsx` — upcoming appointment, recent records
- `MyProfile.jsx` — edit profile, allergies, emergency contacts, insurance
- `BookAppointment.jsx` — stepped flow: department → doctor → slot → confirm
- `MyAppointments.jsx` — upcoming/past with cancel option
- `MyHistory.jsx` — read-only consultation history

---

## Verification Plan

### Manual Verification
1. Start backend: `cd backend && uvicorn app.main:app --reload` → Swagger at `/docs`
2. Start frontend: `cd frontend && npm run dev`
3. End-to-end walkthrough:
   - Register a patient → login → see patient dashboard
   - Login as admin → create departments, doctors
   - Login as patient → book appointment → confirm
   - Login as doctor → see appointment → complete consultation
   - Login as patient → see consultation in medical history
   - Verify 403 on cross-patient data access
4. Toggle light/dark mode → verify all pages render correctly in both themes
5. Verify responsive layout at mobile (375px), tablet (768px), desktop (1440px)

> [!IMPORTANT]
> This is a large build. I'll build the **complete backend first** (all 6 modules, fully functional with seed data), then the **complete frontend** (all role-based views). Estimated ~40+ files.

## Open Questions

> [!IMPORTANT]
> **Demo data:** I'll seed demo departments (Cardiology, Neurology, General Medicine, etc.), a couple of doctors, and a test patient so the system is immediately usable. The admin account will be `admin / Admin@123`. Sound good?

> [!IMPORTANT]
> **Available slots computation:** I'll compute slots from `doctor_availability` minus existing booked `appointments` (the dynamic approach). Each slot will be a 30-minute window within the doctor's available hours. Correct?

> [!IMPORTANT]
> **Ports:** Backend at `localhost:8000`, frontend at `localhost:5173` (Vite default). Any preference?
