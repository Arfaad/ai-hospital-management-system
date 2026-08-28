# AI Hospital Management System (AI HMS)

A modern, full-stack Hospital Management System built with **FastAPI**, **React 18 (Vite)**, **Tailwind CSS**, and **Supabase PostgreSQL**.

---

## ⚡ 1-Click Quickstart (Clone & Run)

### 1. Clone the Project
```bash
git clone <repository-url>
cd "AI HMS"
```

### 2. Run the App
* **On Windows:** Double-click or run:
  ```powershell
  .\start_aihms.bat
  ```
  *(or `.\run.bat`)*

* **On macOS / Linux:**
  ```bash
  chmod +x start_aihms.sh
  ./start_aihms.sh
  ```

> 💡 **What the script does automatically:**
> - Verifies Python 3.10+ and Node.js 18+
> - Automatically creates `backend/.env` connected to Supabase Cloud PostgreSQL
> - Installs backend and frontend dependencies if missing
> - Starts the FastAPI Backend on `http://localhost:8000`
> - Starts the React Vite Frontend on `http://localhost:5173`
> - Automatically launches your web browser!

---

## 🔑 Default Demo Accounts

| Role | Username | Password | Notes |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin` | `Admin@123` | Full access to Doctors, Patients, Departments, and Appointments |
| **Doctor** | `satish` | `Satish@123` | Dr. Satish Kumar (Cardiology) - Consultations, Patient History, Availability |
| **Patient** | `alice` | `Alice@123` | Patient - Book Appointments, Medical History, Prescriptions |

*(You can also register brand new patients anytime on the [Registration Page](http://localhost:5173/register)).*

---

## 🛠️ Tech Stack

* **Backend:** Python 3.10+ / FastAPI, SQLAlchemy 2.0, Pydantic v2, Psycopg2, Passlib (Bcrypt), Python-Jose (JWT)
* **Frontend:** React 18 (Vite), Tailwind CSS v3, Axios, React Router v6, TanStack React Query, React Hook Form
* **Database:** Supabase Cloud PostgreSQL (Ready out of the box)
* **Theming:** Handcrafted Dark & Light Mode support
