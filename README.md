# AI Hospital Management System (AI HMS)

A modern, full-stack Hospital Management System prototype built with **FastAPI**, **React (Vite)**, **Tailwind CSS**, and **MySQL**.

---

## ??? Architecture & Tech Stack

* **Backend:** Python 3.10+ / FastAPI, SQLAlchemy 2.0, Pydantic v2, PyMySQL, Passlib (Bcrypt), Python-Jose (JWT)
* **Frontend:** React 18 (Vite), Tailwind CSS v3, Axios, React Router v6, TanStack React Query, React Hook Form
* **Database:** MySQL 8.0+
* **Theming:** Light & Dark Mode support with handcrafted typography (DM Serif Display, Inter, JetBrains Mono)

---

## ?? Prerequisites

Make sure the following tools are installed on your machine:
1. **Python 3.10+** — [python.org](https://www.python.org/downloads/)
2. **Node.js 18+** & **npm** — [nodejs.org](https://nodejs.org/)
3. **MySQL Server 8.0+** (Running locally on port 3306)

---

## ?? Quick Setup Guide

### 1. Clone or Download the Project
```bash
git clone <repository-url>
cd "AI HMS"
```

### 2. Database Setup (MySQL)
1. Open MySQL Workbench or MySQL CLI:
```sql
CREATE DATABASE IF NOT EXISTS aihms;
```
2. By default, the backend connects using:
   * **Host:** `localhost:3306`
   * **Database:** `aihms`
   * **User:** `root`
   * **Password:** `groot` (Change this in `backend/.env` if your local MySQL credentials differ).

---

### 3. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# (Optional) Create a virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server (automatically initializes tables & seed data on first run)
python -m uvicorn app.main:app --reload
```
* Backend API runs at: **`http://localhost:8000`**
* Interactive Swagger Docs: **`http://localhost:8000/docs`**

---

### 4. Frontend Setup

Open a new terminal window:

```bash
# Navigate to the frontend directory
cd frontend

# Install Node modules
npm install

# Start the Vite development server
npm run dev
```
* Frontend Web App runs at: **`http://localhost:5173`**

---

## ?? Default Login Accounts

| Role | Username | Password | Notes |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin` | `Admin@123` | Full access to Doctors, Patients, Departments, and Appointments |
| **Doctor** | `satish` | `Satish@123` | Dr. Satish Kumar (Cardiology) — Consultation, Availability & Patients |
| **Patient** | `alice` | `Alice@123` | Patient — Book Appointments, Medical History, Prescriptions |

> ?? *You can also register brand new patients anytime on the [Registration Page](http://localhost:5173/register).*

---

## ?? Key Features

* **Role-Based Portals:** Dedicated custom dashboards and workflows for Admins, Doctors, and Patients.
* **Clinical Consultations & Prescriptions:** Doctors can record chief complaints, ICD-10 diagnoses, vitals, prescriptions, and follow-ups.
* **Patient Medical History:** Patients can review past consultations, prescribed treatments, and recorded vitals.
* **Doctor Patient Scoping:** Doctors only see patients they have consulted, treated, or have scheduled appointments with.
* **Department Management:** Full CRUD (create, edit, floor assignment, deactivation) for hospital departments.
* **Appointment Scheduling:** 4-step booking flow with doctor availability matching and real-time status transitions (`SCHEDULED` ? `IN_PROGRESS` ? `COMPLETED`).
* **Dark / Light Mode:** Instant theme switching with contrast-tested colors and smooth CSS transitions.

---

## ?? Project Structure

```
AI HMS/
+-- backend/
¦   +-- app/
¦   ¦   +-- auth/           # Authentication, JWT, Roles, User models
¦   ¦   +-- department/     # Department management & routing
¦   ¦   +-- doctor/         # Doctor profiles & availability scheduling
¦   ¦   +-- patient/        # Patient profiles, allergies, emergency contacts
¦   ¦   +-- appointment/    # Appointment booking, slots & status
¦   ¦   +-- consultation/   # Clinical consultations, vitals & medical records
¦   ¦   +-- core/           # Database engine, config, security
¦   +-- requirements.txt
¦   +-- .env.example
+-- frontend/
¦   +-- src/
¦   ¦   +-- api/            # Axios API client modules
¦   ¦   +-- components/     # Layout (RailNav, TopBar) & UI elements (Badge, Button, Modal, DataTable)
¦   ¦   +-- context/        # AuthContext & ThemeContext
¦   ¦   +-- pages/          # Admin, Doctor, Patient, and Auth pages
¦   +-- package.json
¦   +-- tailwind.config.js
+-- README.md
```
