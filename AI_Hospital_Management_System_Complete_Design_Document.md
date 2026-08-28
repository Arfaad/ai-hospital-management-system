# AI HOSPITAL MANAGEMENT SYSTEM
## Complete Design & Architecture Document

---

**Project Title:** AI Hospital Management System  
**Version:** 1.0  
**Date:** August 26, 2026  
**Document Type:** Technical Design & Architecture Specification  

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [System Architecture Overview](#2-system-architecture-overview)
3. [Technology Stack](#3-technology-stack)
4. [Database Design — Complete ER Diagram](#4-database-design--complete-er-diagram)
5. [Database Tables — Detailed Schema](#5-database-tables--detailed-schema)
6. [Spring Boot Package Structure](#6-spring-boot-package-structure)
7. [REST API Design — All Modules](#7-rest-api-design--all-modules)
8. [Security Architecture](#8-security-architecture)
9. [AI Module Architecture](#9-ai-module-architecture)
10. [Development Plan — Step by Step](#10-development-plan--step-by-step)
11. [Deployment Architecture](#11-deployment-architecture)
12. [Appendix](#12-appendix)

---

# 1. EXECUTIVE SUMMARY

The **AI Hospital Management System (AI-HMS)** is a centralized hospital information platform that integrates patient management, doctor management, appointments, electronic medical records, laboratory services, pharmacy, billing, admissions, and hospital operations into a unified system.

An AI-powered assistant provides intelligent medical-record search, document retrieval, patient-history summarization, natural-language interaction, and hospital operational insights while enforcing role-based access to sensitive information.

### Five Major Pillars

```
                  AI HOSPITAL MANAGEMENT SYSTEM
                             │
          ┌──────────────────┼──────────────────┐
          ↓                  ↓                  ↓
     MANAGEMENT             AI               SECURITY
          │                  │                  │
    Patient              RAG              JWT / RBAC
    Doctor               Search           Audit Logs
    Appointment          Summary          Authorization
    Pharmacy             AI Assistant
    Laboratory           Insights
    Billing
    Operations
          │                  │                  │
          └──────────────────┼──────────────────┘
                             ↓
                       PostgreSQL + pgvector
                             +
                        Dockerized Backend
```

### User Roles

| Role                  | Primary Responsibilities                                      |
|-----------------------|---------------------------------------------------------------|
| Administrator         | Hospital operations, all modules, system configuration        |
| Doctor                | Consultations, diagnoses, prescriptions, lab requests, AI     |
| Nurse                 | Vitals, patient status, nursing notes                         |
| Laboratory Technician | Test processing, sample management, result entry              |
| Pharmacist            | Medicine dispensing, inventory, stock management              |
| Receptionist          | Patient registration, appointments, admissions                |
| Patient               | Profile, appointments, medical history, AI assistant          |

---

# 2. SYSTEM ARCHITECTURE OVERVIEW

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        REACT FRONTEND                           │
│   (Tailwind CSS + Axios + React Router + Role-Based Views)      │
└─────────────────────────┬───────────────────────────────────────┘
                          │ HTTP / REST / WebSocket
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NGINX (Reverse Proxy)                         │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                 SPRING BOOT APPLICATION                          │
│                   (Modular Monolith)                             │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │   Auth   │ │ Patient  │ │  Doctor  │ │Appointmt │           │
│  │  Module  │ │  Module  │ │  Module  │ │  Module  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │   Lab    │ │ Pharmacy │ │ Billing  │ │ Document │           │
│  │  Module  │ │  Module  │ │  Module  │ │  Module  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │Admission │ │Analytics │ │  Audit   │ │    AI    │           │
│  │  Module  │ │  Module  │ │  Module  │ │  Module  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
│                                                                 │
│  ┌──────────────────────────────────────────────────┐           │
│  │              Spring Security + JWT               │           │
│  └──────────────────────────────────────────────────┘           │
└─────────────┬──────────────┬──────────────┬─────────────────────┘
              │              │              │
              ▼              ▼              ▼
     ┌──────────────┐ ┌──────────┐ ┌──────────────┐
     │  PostgreSQL  │ │  Redis   │ │   pgvector   │
     │  (Primary)   │ │ (Cache)  │ │ (Embeddings) │
     └──────────────┘ └──────────┘ └──────────────┘
```

### Data Flow Architecture

```
User Request → React Frontend → Nginx → Spring Boot Controller
    → Service Layer → Repository Layer → PostgreSQL
    → Response DTO → JSON Response → React Frontend → User

AI Request → React Frontend → Nginx → AI Controller
    → AI Service → Embedding Service → pgvector (Semantic Search)
    → LLM Service → Response → React Frontend → User
```

---

# 3. TECHNOLOGY STACK

### Frontend

| Technology      | Purpose                           | Version    |
|-----------------|-----------------------------------|------------|
| React           | UI Framework                      | 18.x       |
| Tailwind CSS    | Styling                           | 3.x        |
| Axios           | HTTP Client                       | 1.x        |
| React Router    | Client-side Routing               | 6.x        |
| Chart.js        | Dashboard Charts                  | 4.x        |
| React Hook Form | Form Management                   | 7.x        |
| React Query     | Server State Management           | 5.x        |

### Backend

| Technology       | Purpose                          | Version    |
|------------------|----------------------------------|------------|
| Java             | Programming Language             | 21 (LTS)   |
| Spring Boot      | Application Framework            | 3.3.x      |
| Spring MVC       | REST API Layer                   | 6.x        |
| Spring Data JPA  | Data Access Layer                | 3.x        |
| Spring Security  | Authentication & Authorization   | 6.x        |
| Spring AI        | AI/LLM Integration               | 1.0.x      |
| Hibernate        | ORM                              | 6.x        |
| Lombok           | Boilerplate Reduction            | 1.18.x     |
| MapStruct        | Object Mapping                   | 1.5.x      |
| Flyway           | Database Migration               | 10.x       |

### Database

| Technology   | Purpose                             | Version    |
|--------------|-------------------------------------|------------|
| PostgreSQL   | Primary Relational Database         | 16.x       |
| pgvector     | Vector Embeddings for RAG           | 0.7.x      |
| Redis        | Caching, Session Management         | 7.x        |

### AI/ML

| Technology   | Purpose                             |
|--------------|-------------------------------------|
| Spring AI    | LLM Orchestration                   |
| OpenAI / Gemini / Ollama | LLM Provider          |
| pgvector     | Vector Store for RAG                |
| Apache Tika  | Document Text Extraction            |

### Infrastructure

| Technology       | Purpose                          |
|------------------|----------------------------------|
| Docker           | Containerization                 |
| Docker Compose   | Multi-container Orchestration    |
| Nginx            | Reverse Proxy, Static Serving    |
| Prometheus       | Metrics Collection               |
| Grafana          | Monitoring Dashboard             |

---

# 4. DATABASE DESIGN — COMPLETE ER DIAGRAM

## 4.1 Entity-Relationship Diagram (Textual Representation)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              ER DIAGRAM — AI HMS                                     │
│                                                                                     │
│                                                                                     │
│     ┌──────────┐         ┌──────────────┐         ┌──────────────┐                  │
│     │   ROLE   │◄────────┤  USER_ROLE   ├────────►│    USER      │                  │
│     └──────────┘         └──────────────┘         └──────┬───────┘                  │
│                                                          │                          │
│                               ┌──────────────────────────┼────────────────┐         │
│                               │                          │                │         │
│                               ▼                          ▼                ▼         │
│                        ┌──────────┐              ┌──────────┐     ┌───────────┐     │
│                        │ PATIENT  │              │  DOCTOR  │     │   STAFF   │     │
│                        └────┬─────┘              └────┬─────┘     └───────────┘     │
│                             │                         │                             │
│           ┌─────────────────┼──────────────────┐      │                             │
│           │                 │                  │      │                             │
│           ▼                 ▼                  ▼      │                             │
│    ┌────────────┐   ┌────────────┐    ┌────────────┐  │                             │
│    │  ALLERGY   │   │ EMERGENCY  │    │ INSURANCE  │  │                             │
│    │            │   │  CONTACT   │    │            │  │                             │
│    └────────────┘   └────────────┘    └────────────┘  │                             │
│                                                       │                             │
│                              ┌─────────────┐          │                             │
│                              │ DEPARTMENT  │◄─────────┘                             │
│                              └──────┬──────┘                                        │
│                                     │                                               │
│                              ┌──────┴──────┐                                        │
│                              │    ROOM     │                                        │
│                              └──────┬──────┘                                        │
│                              ┌──────┴──────┐                                        │
│                              │     BED     │                                        │
│                              └─────────────┘                                        │
│                                                                                     │
│    ┌──────────┐        ┌──────────────┐        ┌──────────────┐                     │
│    │ PATIENT  ├───────►│ APPOINTMENT  │◄───────┤   DOCTOR     │                     │
│    └──────────┘        └──────┬───────┘        └──────────────┘                     │
│                               │                                                     │
│                               ▼                                                     │
│                        ┌──────────────┐                                             │
│                        │CONSULTATION  │                                             │
│                        └──────┬───────┘                                             │
│                               │                                                     │
│              ┌────────────────┼────────────────┐                                    │
│              ▼                ▼                ▼                                    │
│    ┌──────────────┐   ┌────────────┐   ┌──────────────┐                            │
│    │ PRESCRIPTION │   │ LAB_TEST   │   │MEDICAL_RECORD│                            │
│    └──────┬───────┘   └─────┬──────┘   └──────────────┘                            │
│           │                 │                                                       │
│           ▼                 ▼                                                       │
│  ┌────────────────┐  ┌────────────┐                                                │
│  │ PRESCRIPTION   │  │ LAB_REPORT │                                                │
│  │    _ITEM       │  └────────────┘                                                │
│  └────────┬───────┘                                                                │
│           │                                                                         │
│           ▼                                                                         │
│    ┌──────────────┐        ┌────────────────┐                                      │
│    │   MEDICINE   │◄───────┤   MEDICINE     │                                      │
│    │              │        │   INVENTORY    │                                      │
│    └──────────────┘        └────────────────┘                                      │
│                                                                                     │
│    ┌──────────┐        ┌──────────────┐        ┌──────────────┐                     │
│    │ PATIENT  ├───────►│   INVOICE    ├───────►│ INVOICE_ITEM │                     │
│    └──────────┘        └──────┬───────┘        └──────────────┘                     │
│                               │                                                     │
│                               ▼                                                     │
│                        ┌──────────────┐                                             │
│                        │   PAYMENT    │                                             │
│                        └──────────────┘                                             │
│                                                                                     │
│    ┌──────────┐        ┌──────────────┐                                             │
│    │ PATIENT  ├───────►│  ADMISSION   │──────────►┌─────┐                           │
│    └──────────┘        └──────────────┘           │ BED │                           │
│                                                   └─────┘                           │
│                                                                                     │
│    ┌──────────┐        ┌──────────────┐                                             │
│    │ PATIENT  ├───────►│   MEDICAL    │                                             │
│    └──────────┘        │   DOCUMENT   │                                             │
│                        └──────┬───────┘                                             │
│                               │                                                     │
│                               ▼                                                     │
│                        ┌──────────────┐        ┌──────────────┐                     │
│                        │  DOCUMENT    ├───────►│  EMBEDDING   │                     │
│                        │   CHUNK      │        │              │                     │
│                        └──────────────┘        └──────────────┘                     │
│                                                                                     │
│                        ┌──────────────┐        ┌──────────────┐                     │
│                        │     AI       ├───────►│     AI       │                     │
│                        │ CONVERSATION │        │   MESSAGE    │                     │
│                        └──────────────┘        └──────────────┘                     │
│                                                                                     │
│                        ┌──────────────┐        ┌──────────────┐                     │
│                        │  AUDIT_LOG   │        │ NOTIFICATION │                     │
│                        └──────────────┘        └──────────────┘                     │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 4.2 Relationship Summary Table

| Parent Entity      | Child Entity         | Relationship | FK Column              |
|---------------------|----------------------|--------------|------------------------|
| User               | UserRole             | 1:N          | user_id                |
| Role               | UserRole             | 1:N          | role_id                |
| User               | Patient              | 1:1          | user_id                |
| User               | Doctor               | 1:1          | user_id                |
| User               | Staff                | 1:1          | user_id                |
| Patient            | Allergy              | 1:N          | patient_id             |
| Patient            | EmergencyContact     | 1:N          | patient_id             |
| Patient            | Insurance            | 1:1          | patient_id             |
| Department         | Doctor               | 1:N          | department_id          |
| Department         | Room                 | 1:N          | department_id          |
| Room               | Bed                  | 1:N          | room_id                |
| Patient            | Appointment          | 1:N          | patient_id             |
| Doctor             | Appointment          | 1:N          | doctor_id              |
| Department         | Appointment          | 1:N          | department_id          |
| Appointment        | Consultation         | 1:1          | appointment_id         |
| Patient            | Consultation         | 1:N          | patient_id             |
| Doctor             | Consultation         | 1:N          | doctor_id              |
| Consultation       | Prescription         | 1:1          | consultation_id        |
| Prescription       | PrescriptionItem     | 1:N          | prescription_id        |
| Medicine           | PrescriptionItem     | 1:N          | medicine_id            |
| Medicine           | MedicineInventory    | 1:N          | medicine_id            |
| Consultation       | LabTest              | 1:N          | consultation_id        |
| Doctor             | LabTest              | 1:N          | requested_by           |
| Patient            | LabTest              | 1:N          | patient_id             |
| LabTest            | LabReport            | 1:1          | lab_test_id            |
| Patient            | MedicalRecord        | 1:N          | patient_id             |
| Consultation       | MedicalRecord        | 1:1          | consultation_id        |
| Patient            | MedicalDocument      | 1:N          | patient_id             |
| MedicalDocument    | DocumentChunk        | 1:N          | document_id            |
| DocumentChunk      | Embedding            | 1:1          | chunk_id               |
| Patient            | Admission            | 1:N          | patient_id             |
| Doctor             | Admission            | 1:N          | attending_doctor_id    |
| Bed                | Admission            | 1:N          | bed_id                 |
| Patient            | Invoice              | 1:N          | patient_id             |
| Invoice            | InvoiceItem          | 1:N          | invoice_id             |
| Invoice            | Payment              | 1:N          | invoice_id             |
| User               | AIConversation       | 1:N          | user_id                |
| Patient            | AIConversation       | 0..1:N       | patient_id (nullable)  |
| AIConversation     | AIMessage            | 1:N          | conversation_id        |
| User               | AuditLog             | 1:N          | user_id                |
| User               | Notification         | 1:N          | user_id                |

---

# 5. DATABASE TABLES — DETAILED SCHEMA

## 5.1 Authentication & Authorization

### Table: users

| Column            | Type            | Constraints                            | Description                  |
|-------------------|-----------------|----------------------------------------|------------------------------|
| id                | BIGSERIAL       | PRIMARY KEY                            | Auto-increment ID            |
| uuid              | UUID            | UNIQUE, NOT NULL, DEFAULT uuid_v4()    | Public identifier            |
| username          | VARCHAR(50)     | UNIQUE, NOT NULL                       | Login username               |
| email             | VARCHAR(100)    | UNIQUE, NOT NULL                       | Email address                |
| password_hash     | VARCHAR(255)    | NOT NULL                               | BCrypt hashed password       |
| first_name        | VARCHAR(50)     | NOT NULL                               | First name                   |
| last_name         | VARCHAR(50)     | NOT NULL                               | Last name                    |
| phone             | VARCHAR(20)     |                                        | Phone number                 |
| avatar_url        | VARCHAR(500)    |                                        | Profile picture URL          |
| is_active         | BOOLEAN         | NOT NULL, DEFAULT TRUE                 | Account active status        |
| is_email_verified | BOOLEAN         | NOT NULL, DEFAULT FALSE                | Email verification status    |
| last_login_at     | TIMESTAMP       |                                        | Last login timestamp         |
| created_at        | TIMESTAMP       | NOT NULL, DEFAULT CURRENT_TIMESTAMP    | Record creation time         |
| updated_at        | TIMESTAMP       | NOT NULL, DEFAULT CURRENT_TIMESTAMP    | Record update time           |

**Indexes:** idx_users_username, idx_users_email, idx_users_uuid

---

### Table: roles

| Column      | Type          | Constraints               | Description         |
|-------------|---------------|---------------------------|---------------------|
| id          | BIGSERIAL     | PRIMARY KEY               | Auto-increment ID   |
| name        | VARCHAR(30)   | UNIQUE, NOT NULL          | Role name           |
| description | VARCHAR(255)  |                           | Role description    |
| created_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()   | Creation time       |

**Seed Data:**
```
ROLE_ADMIN, ROLE_DOCTOR, ROLE_NURSE, ROLE_LAB_TECHNICIAN,
ROLE_PHARMACIST, ROLE_RECEPTIONIST, ROLE_PATIENT
```

---

### Table: user_roles

| Column   | Type    | Constraints                               | Description      |
|----------|---------|-------------------------------------------|------------------|
| user_id  | BIGINT  | FK → users(id), NOT NULL                  | User reference   |
| role_id  | BIGINT  | FK → roles(id), NOT NULL                  | Role reference   |

**PK:** (user_id, role_id)

---

### Table: refresh_tokens

| Column      | Type          | Constraints                       | Description          |
|-------------|---------------|-----------------------------------|----------------------|
| id          | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID    |
| user_id     | BIGINT        | FK → users(id), NOT NULL          | Token owner          |
| token       | VARCHAR(500)  | UNIQUE, NOT NULL                  | Refresh token value  |
| expires_at  | TIMESTAMP     | NOT NULL                          | Expiration time      |
| is_revoked  | BOOLEAN       | NOT NULL, DEFAULT FALSE           | Revocation flag      |
| created_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time        |

---

## 5.2 Patient Management

### Table: patients

| Column          | Type          | Constraints                        | Description                    |
|-----------------|---------------|------------------------------------|--------------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID              |
| patient_id      | VARCHAR(20)   | UNIQUE, NOT NULL                   | Formatted ID (PAT-2026-00142) |
| user_id         | BIGINT        | FK → users(id), UNIQUE, NOT NULL   | Associated user account        |
| date_of_birth   | DATE          | NOT NULL                           | Date of birth                  |
| gender          | VARCHAR(10)   | NOT NULL                           | MALE / FEMALE / OTHER          |
| blood_group     | VARCHAR(5)    |                                    | A+, B-, O+, AB+, etc.         |
| marital_status  | VARCHAR(15)   |                                    | Single / Married / Divorced    |
| occupation      | VARCHAR(100)  |                                    | Occupation                     |
| address_line1   | VARCHAR(255)  |                                    | Address line 1                 |
| address_line2   | VARCHAR(255)  |                                    | Address line 2                 |
| city            | VARCHAR(100)  |                                    | City                           |
| state           | VARCHAR(100)  |                                    | State                          |
| pincode         | VARCHAR(10)   |                                    | PIN / ZIP code                 |
| country         | VARCHAR(50)   | DEFAULT 'India'                    | Country                        |
| registration_date | DATE        | NOT NULL, DEFAULT CURRENT_DATE     | Registration date              |
| status          | VARCHAR(15)   | NOT NULL, DEFAULT 'ACTIVE'         | ACTIVE / INACTIVE / DECEASED   |
| notes           | TEXT          |                                    | Additional notes               |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time                  |
| updated_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time                    |

**Indexes:** idx_patients_patient_id, idx_patients_user_id, idx_patients_blood_group

---

### Table: patient_allergies

| Column      | Type          | Constraints                        | Description            |
|-------------|---------------|------------------------------------|------------------------|
| id          | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID      |
| patient_id  | BIGINT        | FK → patients(id), NOT NULL        | Patient reference      |
| allergy     | VARCHAR(255)  | NOT NULL                           | Allergy name           |
| severity    | VARCHAR(15)   | NOT NULL                           | MILD / MODERATE / SEVERE |
| notes       | TEXT          |                                    | Additional details     |
| created_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time          |

---

### Table: emergency_contacts

| Column       | Type          | Constraints                       | Description          |
|--------------|---------------|-----------------------------------|----------------------|
| id           | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID    |
| patient_id   | BIGINT        | FK → patients(id), NOT NULL       | Patient reference    |
| name         | VARCHAR(100)  | NOT NULL                          | Contact name         |
| relationship | VARCHAR(50)   | NOT NULL                          | Relationship         |
| phone        | VARCHAR(20)   | NOT NULL                          | Phone number         |
| email        | VARCHAR(100)  |                                   | Email                |
| is_primary   | BOOLEAN       | NOT NULL, DEFAULT FALSE           | Primary contact flag |
| created_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time        |

---

### Table: patient_insurance

| Column           | Type          | Constraints                        | Description            |
|------------------|---------------|------------------------------------|------------------------|
| id               | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID      |
| patient_id       | BIGINT        | FK → patients(id), UNIQUE, NOT NULL | Patient reference     |
| provider         | VARCHAR(100)  | NOT NULL                           | Insurance provider     |
| policy_number    | VARCHAR(50)   | NOT NULL                           | Policy number          |
| group_number     | VARCHAR(50)   |                                    | Group number           |
| coverage_type    | VARCHAR(50)   |                                    | Coverage type          |
| valid_from       | DATE          | NOT NULL                           | Coverage start         |
| valid_until      | DATE          | NOT NULL                           | Coverage end           |
| max_coverage     | DECIMAL(12,2) |                                    | Maximum coverage amount|
| created_at       | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time          |
| updated_at       | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time            |

---

## 5.3 Department Management

### Table: departments

| Column       | Type          | Constraints                | Description              |
|--------------|---------------|----------------------------|--------------------------|
| id           | BIGSERIAL     | PRIMARY KEY                | Auto-increment ID        |
| name         | VARCHAR(100)  | UNIQUE, NOT NULL           | Department name          |
| code         | VARCHAR(10)   | UNIQUE, NOT NULL           | Short code (CARD, NEUR)  |
| description  | TEXT          |                            | Description              |
| head_doctor_id | BIGINT      | FK → doctors(id)           | Head of department       |
| floor        | VARCHAR(10)   |                            | Floor location           |
| phone_ext    | VARCHAR(10)   |                            | Phone extension          |
| is_active    | BOOLEAN       | NOT NULL, DEFAULT TRUE     | Active status            |
| created_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()    | Creation time            |
| updated_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()    | Update time              |

---

## 5.4 Doctor Management

### Table: doctors

| Column            | Type           | Constraints                        | Description              |
|-------------------|----------------|------------------------------------|--------------------------|
| id                | BIGSERIAL      | PRIMARY KEY                        | Auto-increment ID        |
| doctor_id         | VARCHAR(20)    | UNIQUE, NOT NULL                   | Formatted ID (DOC-00102) |
| user_id           | BIGINT         | FK → users(id), UNIQUE, NOT NULL   | Associated user account  |
| department_id     | BIGINT         | FK → departments(id), NOT NULL     | Department               |
| specialization    | VARCHAR(100)   | NOT NULL                           | Specialization           |
| qualification     | VARCHAR(255)   | NOT NULL                           | Degrees / Qualifications |
| experience_years  | INTEGER        |                                    | Years of experience      |
| license_number    | VARCHAR(50)    | UNIQUE, NOT NULL                   | Medical license number   |
| consultation_fee  | DECIMAL(10,2)  | NOT NULL                           | Consultation fee         |
| bio               | TEXT           |                                    | Professional bio         |
| status            | VARCHAR(15)    | NOT NULL, DEFAULT 'ACTIVE'         | ACTIVE / ON_LEAVE / INACTIVE |
| created_at        | TIMESTAMP      | NOT NULL, DEFAULT NOW()            | Creation time            |
| updated_at        | TIMESTAMP      | NOT NULL, DEFAULT NOW()            | Update time              |

**Indexes:** idx_doctors_doctor_id, idx_doctors_department_id, idx_doctors_specialization

---

### Table: doctor_availability

| Column       | Type        | Constraints                      | Description            |
|--------------|-------------|----------------------------------|------------------------|
| id           | BIGSERIAL   | PRIMARY KEY                      | Auto-increment ID      |
| doctor_id    | BIGINT      | FK → doctors(id), NOT NULL       | Doctor reference       |
| day_of_week  | VARCHAR(10) | NOT NULL                         | MONDAY, TUESDAY, etc.  |
| start_time   | TIME        | NOT NULL                         | Availability start     |
| end_time     | TIME        | NOT NULL                         | Availability end       |
| max_patients | INTEGER     | NOT NULL, DEFAULT 20             | Max patients per slot  |
| is_active    | BOOLEAN     | NOT NULL, DEFAULT TRUE           | Active flag            |

**Unique:** (doctor_id, day_of_week, start_time)

---

## 5.5 Appointment Management

### Table: appointments

| Column          | Type          | Constraints                        | Description               |
|-----------------|---------------|------------------------------------|---------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID         |
| appointment_id  | VARCHAR(20)   | UNIQUE, NOT NULL                   | Formatted ID (APT-000542) |
| patient_id      | BIGINT        | FK → patients(id), NOT NULL        | Patient reference         |
| doctor_id       | BIGINT        | FK → doctors(id), NOT NULL         | Doctor reference          |
| department_id   | BIGINT        | FK → departments(id), NOT NULL     | Department reference      |
| appointment_date | DATE         | NOT NULL                           | Date of appointment       |
| appointment_time | TIME         | NOT NULL                           | Time of appointment       |
| end_time        | TIME          |                                    | Expected end time         |
| reason          | TEXT          |                                    | Reason for visit          |
| status          | VARCHAR(15)   | NOT NULL, DEFAULT 'SCHEDULED'      | Status (see below)        |
| type            | VARCHAR(20)   | NOT NULL, DEFAULT 'IN_PERSON'      | IN_PERSON / FOLLOW_UP / EMERGENCY |
| notes           | TEXT          |                                    | Additional notes          |
| cancelled_reason | TEXT         |                                    | Cancellation reason       |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time             |
| updated_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time               |

**Statuses:** SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW  
**Indexes:** idx_appointments_patient, idx_appointments_doctor, idx_appointments_date, idx_appointments_status

---

## 5.6 Consultation & Medical Records

### Table: consultations

| Column            | Type          | Constraints                         | Description              |
|-------------------|---------------|-------------------------------------|--------------------------|
| id                | BIGSERIAL     | PRIMARY KEY                         | Auto-increment ID        |
| consultation_id   | VARCHAR(20)   | UNIQUE, NOT NULL                    | Formatted ID             |
| appointment_id    | BIGINT        | FK → appointments(id), UNIQUE       | Linked appointment       |
| patient_id        | BIGINT        | FK → patients(id), NOT NULL         | Patient reference        |
| doctor_id         | BIGINT        | FK → doctors(id), NOT NULL          | Doctor reference         |
| consultation_date | DATE          | NOT NULL                            | Consultation date        |
| chief_complaint   | TEXT          | NOT NULL                            | Chief complaint          |
| history_present   | TEXT          |                                     | History of present illness |
| examination       | TEXT          |                                     | Physical examination     |
| diagnosis         | TEXT          |                                     | Diagnosis                |
| diagnosis_code    | VARCHAR(20)   |                                     | ICD-10 code              |
| treatment_plan    | TEXT          |                                     | Treatment plan           |
| doctor_notes      | TEXT          |                                     | Additional notes         |
| follow_up_date    | DATE          |                                     | Follow-up date           |
| follow_up_notes   | TEXT          |                                     | Follow-up instructions   |
| vitals_bp         | VARCHAR(15)   |                                     | Blood pressure           |
| vitals_pulse      | INTEGER       |                                     | Pulse rate               |
| vitals_temp       | DECIMAL(4,1)  |                                     | Temperature              |
| vitals_weight     | DECIMAL(5,1)  |                                     | Weight in kg             |
| vitals_height     | DECIMAL(5,1)  |                                     | Height in cm             |
| vitals_spo2       | INTEGER       |                                     | Oxygen saturation        |
| status            | VARCHAR(15)   | NOT NULL, DEFAULT 'IN_PROGRESS'     | Status                   |
| created_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()             | Creation time            |
| updated_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()             | Update time              |

---

### Table: medical_records

| Column          | Type          | Constraints                        | Description              |
|-----------------|---------------|------------------------------------|--------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID        |
| patient_id      | BIGINT        | FK → patients(id), NOT NULL        | Patient reference        |
| consultation_id | BIGINT        | FK → consultations(id)             | Linked consultation      |
| record_type     | VARCHAR(30)   | NOT NULL                           | CONSULTATION / LAB / ADMISSION / NOTE |
| title           | VARCHAR(255)  | NOT NULL                           | Record title             |
| description     | TEXT          |                                    | Record description       |
| record_date     | DATE          | NOT NULL                           | Date of record           |
| created_by      | BIGINT        | FK → users(id), NOT NULL           | Creator                  |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time            |

**Indexes:** idx_medical_records_patient, idx_medical_records_date

---

## 5.7 Prescription Management

### Table: prescriptions

| Column            | Type          | Constraints                        | Description              |
|-------------------|---------------|------------------------------------|--------------------------|
| id                | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID        |
| prescription_id   | VARCHAR(20)   | UNIQUE, NOT NULL                   | Formatted ID             |
| consultation_id   | BIGINT        | FK → consultations(id), NOT NULL   | Linked consultation      |
| patient_id        | BIGINT        | FK → patients(id), NOT NULL        | Patient reference        |
| doctor_id         | BIGINT        | FK → doctors(id), NOT NULL         | Doctor reference         |
| prescription_date | DATE          | NOT NULL                           | Date prescribed          |
| notes             | TEXT          |                                    | Additional notes         |
| status            | VARCHAR(15)   | NOT NULL, DEFAULT 'ACTIVE'         | ACTIVE / DISPENSED / CANCELLED |
| created_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time            |
| updated_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time              |

---

### Table: prescription_items

| Column          | Type          | Constraints                        | Description              |
|-----------------|---------------|------------------------------------|--------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID        |
| prescription_id | BIGINT        | FK → prescriptions(id), NOT NULL   | Prescription reference   |
| medicine_id     | BIGINT        | FK → medicines(id), NOT NULL       | Medicine reference       |
| dosage          | VARCHAR(50)   | NOT NULL                           | e.g., "500mg"            |
| frequency       | VARCHAR(50)   | NOT NULL                           | e.g., "Twice daily"      |
| duration        | VARCHAR(50)   | NOT NULL                           | e.g., "7 days"           |
| route           | VARCHAR(30)   | DEFAULT 'ORAL'                     | ORAL / IV / TOPICAL etc. |
| instructions    | TEXT          |                                    | Special instructions     |
| quantity        | INTEGER       | NOT NULL                           | Total quantity           |
| is_dispensed    | BOOLEAN       | NOT NULL, DEFAULT FALSE            | Dispensed flag           |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time            |

---

## 5.8 Pharmacy Management

### Table: medicines

| Column            | Type           | Constraints                    | Description              |
|-------------------|----------------|--------------------------------|--------------------------|
| id                | BIGSERIAL      | PRIMARY KEY                    | Auto-increment ID        |
| medicine_id       | VARCHAR(20)    | UNIQUE, NOT NULL               | Formatted ID (MED-00234) |
| name              | VARCHAR(200)   | NOT NULL                       | Medicine name            |
| generic_name      | VARCHAR(200)   |                                | Generic / chemical name  |
| category          | VARCHAR(50)    | NOT NULL                       | Category                 |
| form              | VARCHAR(30)    | NOT NULL                       | TABLET / SYRUP / INJECTION / CREAM |
| strength          | VARCHAR(30)    |                                | e.g., "500mg"            |
| manufacturer      | VARCHAR(200)   |                                | Manufacturer name        |
| unit_price        | DECIMAL(10,2)  | NOT NULL                       | Price per unit           |
| requires_prescription | BOOLEAN    | NOT NULL, DEFAULT TRUE         | Prescription required    |
| description       | TEXT           |                                | Description              |
| is_active         | BOOLEAN        | NOT NULL, DEFAULT TRUE         | Active status            |
| created_at        | TIMESTAMP      | NOT NULL, DEFAULT NOW()        | Creation time            |
| updated_at        | TIMESTAMP      | NOT NULL, DEFAULT NOW()        | Update time              |

---

### Table: medicine_inventory

| Column             | Type           | Constraints                       | Description              |
|--------------------|----------------|-----------------------------------|--------------------------|
| id                 | BIGSERIAL      | PRIMARY KEY                       | Auto-increment ID        |
| medicine_id        | BIGINT         | FK → medicines(id), NOT NULL      | Medicine reference       |
| batch_number       | VARCHAR(50)    | NOT NULL                          | Batch number             |
| quantity           | INTEGER        | NOT NULL                          | Current quantity         |
| min_quantity       | INTEGER        | NOT NULL, DEFAULT 50              | Minimum stock level      |
| manufacturing_date | DATE           | NOT NULL                          | Manufacturing date       |
| expiry_date        | DATE           | NOT NULL                          | Expiry date              |
| supplier           | VARCHAR(200)   |                                   | Supplier name            |
| purchase_price     | DECIMAL(10,2)  |                                   | Purchase price per unit  |
| location           | VARCHAR(50)    |                                   | Storage location         |
| status             | VARCHAR(15)    | NOT NULL, DEFAULT 'IN_STOCK'      | IN_STOCK / LOW / EXPIRED |
| created_at         | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Creation time            |
| updated_at         | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Update time              |

**Indexes:** idx_inventory_medicine, idx_inventory_expiry, idx_inventory_status

---

## 5.9 Laboratory Management

### Table: lab_tests

| Column            | Type          | Constraints                         | Description              |
|-------------------|---------------|-------------------------------------|--------------------------|
| id                | BIGSERIAL     | PRIMARY KEY                         | Auto-increment ID        |
| test_id           | VARCHAR(20)   | UNIQUE, NOT NULL                    | Formatted ID (LAB-00891) |
| consultation_id   | BIGINT        | FK → consultations(id)              | Linked consultation      |
| patient_id        | BIGINT        | FK → patients(id), NOT NULL         | Patient reference        |
| requested_by      | BIGINT        | FK → doctors(id), NOT NULL          | Requesting doctor        |
| test_name         | VARCHAR(200)  | NOT NULL                            | Test name                |
| test_category     | VARCHAR(50)   | NOT NULL                            | BLOOD / URINE / IMAGING etc. |
| description       | TEXT          |                                     | Test description         |
| priority          | VARCHAR(15)   | NOT NULL, DEFAULT 'NORMAL'          | NORMAL / URGENT / STAT   |
| sample_type       | VARCHAR(50)   |                                     | Blood / Urine / Tissue   |
| sample_collected  | BOOLEAN       | NOT NULL, DEFAULT FALSE             | Sample collected flag    |
| sample_collected_at | TIMESTAMP   |                                     | Collection timestamp     |
| status            | VARCHAR(20)   | NOT NULL, DEFAULT 'REQUESTED'       | Status (see below)       |
| notes             | TEXT          |                                     | Additional notes         |
| created_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()             | Creation time            |
| updated_at        | TIMESTAMP     | NOT NULL, DEFAULT NOW()             | Update time              |

**Statuses:** REQUESTED, SAMPLE_COLLECTED, PROCESSING, COMPLETED, CANCELLED  
**Indexes:** idx_lab_tests_patient, idx_lab_tests_status, idx_lab_tests_requested_by

---

### Table: lab_reports

| Column          | Type          | Constraints                        | Description                |
|-----------------|---------------|------------------------------------|----------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID          |
| report_id       | VARCHAR(20)   | UNIQUE, NOT NULL                   | Formatted ID               |
| lab_test_id     | BIGINT        | FK → lab_tests(id), UNIQUE, NOT NULL | Linked lab test           |
| patient_id      | BIGINT        | FK → patients(id), NOT NULL        | Patient reference          |
| result_data     | JSONB         | NOT NULL                           | Test results (JSON)        |
| summary         | TEXT          |                                    | Result summary             |
| normal_ranges   | JSONB         |                                    | Normal ranges for tests    |
| interpretation  | TEXT          |                                    | Clinical interpretation    |
| is_abnormal     | BOOLEAN       | NOT NULL, DEFAULT FALSE            | Abnormality flag           |
| verified_by     | BIGINT        | FK → users(id)                     | Verifying technician       |
| verified_at     | TIMESTAMP     |                                    | Verification timestamp     |
| report_file_url | VARCHAR(500)  |                                    | Uploaded report file path  |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time              |
| updated_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time                |

---

## 5.10 Admission & Bed Management

### Table: rooms

| Column        | Type          | Constraints                       | Description              |
|---------------|---------------|-----------------------------------|--------------------------|
| id            | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID        |
| room_number   | VARCHAR(10)   | UNIQUE, NOT NULL                  | Room number              |
| room_type     | VARCHAR(20)   | NOT NULL                          | GENERAL / ICU / PRIVATE / SEMI_PRIVATE |
| department_id | BIGINT        | FK → departments(id)              | Department reference     |
| floor         | VARCHAR(10)   | NOT NULL                          | Floor number             |
| daily_rate    | DECIMAL(10,2) | NOT NULL                          | Daily rate               |
| is_active     | BOOLEAN       | NOT NULL, DEFAULT TRUE            | Active status            |
| created_at    | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time            |

---

### Table: beds

| Column      | Type          | Constraints                       | Description              |
|-------------|---------------|-----------------------------------|--------------------------|
| id          | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID        |
| bed_number  | VARCHAR(10)   | NOT NULL                          | Bed number               |
| room_id     | BIGINT        | FK → rooms(id), NOT NULL          | Room reference           |
| status      | VARCHAR(15)   | NOT NULL, DEFAULT 'AVAILABLE'     | AVAILABLE / OCCUPIED / RESERVED / MAINTENANCE |
| created_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time            |
| updated_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Update time              |

**Unique:** (room_id, bed_number)

---

### Table: admissions

| Column              | Type          | Constraints                       | Description              |
|---------------------|---------------|-----------------------------------|--------------------------|
| id                  | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID        |
| admission_id        | VARCHAR(20)   | UNIQUE, NOT NULL                  | Formatted ID             |
| patient_id          | BIGINT        | FK → patients(id), NOT NULL       | Patient reference        |
| bed_id              | BIGINT        | FK → beds(id), NOT NULL           | Assigned bed             |
| attending_doctor_id | BIGINT        | FK → doctors(id), NOT NULL        | Attending doctor         |
| admission_date      | TIMESTAMP     | NOT NULL                          | Admission date/time      |
| discharge_date      | TIMESTAMP     |                                   | Discharge date/time      |
| reason              | TEXT          | NOT NULL                          | Reason for admission     |
| diagnosis           | TEXT          |                                   | Admission diagnosis      |
| discharge_summary   | TEXT          |                                   | Discharge summary        |
| status              | VARCHAR(15)   | NOT NULL, DEFAULT 'ADMITTED'      | ADMITTED / DISCHARGED / TRANSFERRED |
| created_at          | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time            |
| updated_at          | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Update time              |

---

## 5.11 Billing Management

### Table: invoices

| Column         | Type           | Constraints                       | Description              |
|----------------|----------------|-----------------------------------|--------------------------|
| id             | BIGSERIAL      | PRIMARY KEY                       | Auto-increment ID        |
| invoice_id     | VARCHAR(20)    | UNIQUE, NOT NULL                  | Formatted ID (INV-00456) |
| patient_id     | BIGINT         | FK → patients(id), NOT NULL       | Patient reference        |
| admission_id   | BIGINT         | FK → admissions(id)               | Linked admission         |
| total_amount   | DECIMAL(12,2)  | NOT NULL, DEFAULT 0               | Total amount             |
| discount       | DECIMAL(12,2)  | NOT NULL, DEFAULT 0               | Discount amount          |
| tax             | DECIMAL(12,2) | NOT NULL, DEFAULT 0               | Tax amount               |
| net_amount     | DECIMAL(12,2)  | NOT NULL, DEFAULT 0               | Net payable              |
| paid_amount    | DECIMAL(12,2)  | NOT NULL, DEFAULT 0               | Amount paid              |
| status         | VARCHAR(20)    | NOT NULL, DEFAULT 'PENDING'       | PENDING / PARTIALLY_PAID / PAID / CANCELLED |
| due_date       | DATE           |                                   | Payment due date         |
| notes          | TEXT           |                                   | Invoice notes            |
| generated_by   | BIGINT         | FK → users(id), NOT NULL          | Invoice creator          |
| created_at     | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Creation time            |
| updated_at     | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Update time              |

---

### Table: invoice_items

| Column       | Type           | Constraints                       | Description              |
|--------------|----------------|-----------------------------------|--------------------------|
| id           | BIGSERIAL      | PRIMARY KEY                       | Auto-increment ID        |
| invoice_id   | BIGINT         | FK → invoices(id), NOT NULL       | Invoice reference        |
| item_type    | VARCHAR(30)    | NOT NULL                          | CONSULTATION / LAB / MEDICINE / ROOM / BED / SURGERY / OTHER |
| description  | VARCHAR(255)   | NOT NULL                          | Item description         |
| quantity     | INTEGER        | NOT NULL, DEFAULT 1               | Quantity                 |
| unit_price   | DECIMAL(10,2)  | NOT NULL                          | Unit price               |
| total_price  | DECIMAL(10,2)  | NOT NULL                          | Total (qty × unit_price) |
| reference_id | BIGINT         |                                   | Reference to source record |
| created_at   | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Creation time            |

---

### Table: payments

| Column         | Type           | Constraints                       | Description              |
|----------------|----------------|-----------------------------------|--------------------------|
| id             | BIGSERIAL      | PRIMARY KEY                       | Auto-increment ID        |
| payment_id     | VARCHAR(20)    | UNIQUE, NOT NULL                  | Formatted ID             |
| invoice_id     | BIGINT         | FK → invoices(id), NOT NULL       | Invoice reference        |
| amount         | DECIMAL(12,2)  | NOT NULL                          | Payment amount           |
| payment_method | VARCHAR(20)    | NOT NULL                          | CASH / CARD / UPI / INSURANCE / ONLINE |
| transaction_ref | VARCHAR(100)  |                                   | Transaction reference    |
| payment_date   | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Payment date/time        |
| received_by    | BIGINT         | FK → users(id), NOT NULL          | Receiving staff          |
| notes          | TEXT           |                                   | Payment notes            |
| created_at     | TIMESTAMP      | NOT NULL, DEFAULT NOW()           | Creation time            |

---

## 5.12 Medical Document Management

### Table: medical_documents

| Column         | Type          | Constraints                        | Description              |
|----------------|---------------|------------------------------------|--------------------------|
| id             | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID        |
| document_id    | VARCHAR(20)   | UNIQUE, NOT NULL                   | Formatted ID             |
| patient_id     | BIGINT        | FK → patients(id), NOT NULL        | Patient reference        |
| title          | VARCHAR(255)  | NOT NULL                           | Document title           |
| document_type  | VARCHAR(30)   | NOT NULL                           | BLOOD_REPORT / XRAY / MRI / CT / DISCHARGE_SUMMARY / PRESCRIPTION / OTHER |
| file_name      | VARCHAR(255)  | NOT NULL                           | Original file name       |
| file_path      | VARCHAR(500)  | NOT NULL                           | Storage path             |
| file_size      | BIGINT        |                                    | File size in bytes       |
| mime_type      | VARCHAR(100)  |                                    | MIME type                |
| description    | TEXT          |                                    | Document description     |
| uploaded_by    | BIGINT        | FK → users(id), NOT NULL           | Uploader                 |
| is_processed   | BOOLEAN       | NOT NULL, DEFAULT FALSE            | AI processing flag       |
| created_at     | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time            |

---

## 5.13 AI / RAG Tables

### Table: document_chunks

| Column       | Type          | Constraints                              | Description              |
|--------------|---------------|------------------------------------------|--------------------------|
| id           | BIGSERIAL     | PRIMARY KEY                              | Auto-increment ID        |
| document_id  | BIGINT        | FK → medical_documents(id), NOT NULL     | Source document          |
| patient_id   | BIGINT        | FK → patients(id), NOT NULL              | Patient reference        |
| chunk_index  | INTEGER       | NOT NULL                                 | Chunk order              |
| content      | TEXT          | NOT NULL                                 | Chunk text content       |
| metadata     | JSONB         |                                          | Metadata (page, section) |
| token_count  | INTEGER       |                                          | Token count              |
| created_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()                  | Creation time            |

---

### Table: embeddings

| Column     | Type           | Constraints                              | Description              |
|------------|----------------|------------------------------------------|--------------------------|
| id         | BIGSERIAL      | PRIMARY KEY                              | Auto-increment ID        |
| chunk_id   | BIGINT         | FK → document_chunks(id), UNIQUE, NOT NULL | Linked chunk           |
| embedding  | VECTOR(1536)   | NOT NULL                                 | Vector embedding         |
| model      | VARCHAR(50)    | NOT NULL                                 | Embedding model used     |
| created_at | TIMESTAMP      | NOT NULL, DEFAULT NOW()                  | Creation time            |

**Index:** idx_embeddings_vector (using ivfflat or hnsw for approximate nearest neighbor search)

---

### Table: ai_conversations

| Column       | Type          | Constraints                        | Description              |
|--------------|---------------|------------------------------------|--------------------------|
| id           | BIGSERIAL     | PRIMARY KEY                        | Auto-increment ID        |
| user_id      | BIGINT        | FK → users(id), NOT NULL           | Conversation owner       |
| patient_id   | BIGINT        | FK → patients(id)                  | Related patient (nullable) |
| title        | VARCHAR(255)  |                                    | Conversation title       |
| context_type | VARCHAR(20)   | NOT NULL                           | PATIENT / ADMIN / GENERAL |
| is_active    | BOOLEAN       | NOT NULL, DEFAULT TRUE             | Active flag              |
| created_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Creation time            |
| updated_at   | TIMESTAMP     | NOT NULL, DEFAULT NOW()            | Update time              |

---

### Table: ai_messages

| Column          | Type          | Constraints                             | Description              |
|-----------------|---------------|-----------------------------------------|--------------------------|
| id              | BIGSERIAL     | PRIMARY KEY                             | Auto-increment ID        |
| conversation_id | BIGINT        | FK → ai_conversations(id), NOT NULL     | Conversation reference   |
| role            | VARCHAR(15)   | NOT NULL                                | USER / ASSISTANT / SYSTEM |
| content         | TEXT          | NOT NULL                                | Message content          |
| sources         | JSONB         |                                         | Retrieved source refs    |
| token_count     | INTEGER       |                                         | Tokens used              |
| model           | VARCHAR(50)   |                                         | LLM model used           |
| created_at      | TIMESTAMP     | NOT NULL, DEFAULT NOW()                 | Creation time            |

---

## 5.14 Audit & Notifications

### Table: audit_logs

| Column         | Type          | Constraints                       | Description              |
|----------------|---------------|-----------------------------------|--------------------------|
| id             | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID        |
| user_id        | BIGINT        | FK → users(id)                    | Acting user              |
| action         | VARCHAR(50)   | NOT NULL                          | Action type (see below)  |
| entity_type    | VARCHAR(50)   | NOT NULL                          | Target entity type       |
| entity_id      | BIGINT        |                                   | Target entity ID         |
| description    | TEXT          |                                   | Action description       |
| old_value      | JSONB         |                                   | Previous state           |
| new_value      | JSONB         |                                   | New state                |
| ip_address     | VARCHAR(45)   |                                   | Client IP address        |
| user_agent     | VARCHAR(500)  |                                   | Client user agent        |
| status         | VARCHAR(15)   | NOT NULL, DEFAULT 'SUCCESS'       | SUCCESS / FAILURE        |
| created_at     | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Timestamp                |

**Action Types:**
```
LOGIN, LOGOUT, PATIENT_CREATED, PATIENT_UPDATED,
RECORD_VIEWED, RECORD_UPDATED, DOCUMENT_UPLOADED,
PRESCRIPTION_CREATED, BILL_GENERATED, APPOINTMENT_CREATED,
LAB_TEST_REQUESTED, MEDICINE_DISPENSED, ADMISSION_CREATED,
AI_QUERY_EXECUTED
```

**Indexes:** idx_audit_user, idx_audit_action, idx_audit_entity, idx_audit_created

---

### Table: notifications

| Column      | Type          | Constraints                       | Description              |
|-------------|---------------|-----------------------------------|--------------------------|
| id          | BIGSERIAL     | PRIMARY KEY                       | Auto-increment ID        |
| user_id     | BIGINT        | FK → users(id), NOT NULL          | Notification recipient   |
| title       | VARCHAR(255)  | NOT NULL                          | Notification title       |
| message     | TEXT          | NOT NULL                          | Notification content     |
| type        | VARCHAR(30)   | NOT NULL                          | APPOINTMENT / LAB / PHARMACY / BILLING / SYSTEM |
| reference_type | VARCHAR(50)|                                   | Referenced entity type   |
| reference_id | BIGINT       |                                   | Referenced entity ID     |
| is_read     | BOOLEAN       | NOT NULL, DEFAULT FALSE           | Read flag                |
| created_at  | TIMESTAMP     | NOT NULL, DEFAULT NOW()           | Creation time            |

**Indexes:** idx_notifications_user, idx_notifications_read

---

## 5.15 Complete Database Statistics

| Category              | Tables | Description                          |
|-----------------------|--------|--------------------------------------|
| Auth & User           | 4      | users, roles, user_roles, refresh_tokens |
| Patient               | 4      | patients, patient_allergies, emergency_contacts, patient_insurance |
| Department            | 1      | departments                          |
| Doctor                | 2      | doctors, doctor_availability         |
| Appointment           | 1      | appointments                         |
| Consultation          | 2      | consultations, medical_records       |
| Prescription          | 2      | prescriptions, prescription_items    |
| Pharmacy              | 2      | medicines, medicine_inventory        |
| Laboratory            | 2      | lab_tests, lab_reports               |
| Admission & Bed       | 3      | rooms, beds, admissions              |
| Billing               | 3      | invoices, invoice_items, payments    |
| Medical Documents     | 1      | medical_documents                    |
| AI / RAG              | 4      | document_chunks, embeddings, ai_conversations, ai_messages |
| Audit & Notification  | 2      | audit_logs, notifications            |
| **TOTAL**             | **33** |                                      |

---

# 6. SPRING BOOT PACKAGE STRUCTURE

## 6.1 Root Project Structure

```
ai-hospital-management-system/
│
├── backend/                          # Spring Boot Application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/aihms/
│   │   │   │   │
│   │   │   │   ├── AiHmsApplication.java              # Main Application Class
│   │   │   │   │
│   │   │   │   ├── config/                             # Global Configuration
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   ├── JwtConfig.java
│   │   │   │   │   ├── CorsConfig.java
│   │   │   │   │   ├── RedisConfig.java
│   │   │   │   │   ├── AiConfig.java
│   │   │   │   │   ├── OpenApiConfig.java
│   │   │   │   │   ├── AuditConfig.java
│   │   │   │   │   └── WebSocketConfig.java
│   │   │   │   │
│   │   │   │   ├── common/                             # Shared Utilities
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── ApiResponse.java
│   │   │   │   │   │   ├── PagedResponse.java
│   │   │   │   │   │   └── ErrorResponse.java
│   │   │   │   │   ├── exception/
│   │   │   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   │   │   ├── ResourceNotFoundException.java
│   │   │   │   │   │   ├── DuplicateResourceException.java
│   │   │   │   │   │   ├── UnauthorizedException.java
│   │   │   │   │   │   └── BusinessException.java
│   │   │   │   │   ├── util/
│   │   │   │   │   │   ├── IdGenerator.java
│   │   │   │   │   │   ├── DateUtils.java
│   │   │   │   │   │   └── SecurityUtils.java
│   │   │   │   │   └── audit/
│   │   │   │   │       ├── AuditAspect.java
│   │   │   │   │       └── Auditable.java
│   │   │   │   │
│   │   │   │   ├── auth/                               # Authentication Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── AuthController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   │   ├── RegisterRequest.java
│   │   │   │   │   │   ├── AuthResponse.java
│   │   │   │   │   │   ├── RefreshTokenRequest.java
│   │   │   │   │   │   └── ChangePasswordRequest.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── User.java
│   │   │   │   │   │   ├── Role.java
│   │   │   │   │   │   └── RefreshToken.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   │   ├── RoleRepository.java
│   │   │   │   │   │   └── RefreshTokenRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── AuthService.java
│   │   │   │   │   │   └── AuthServiceImpl.java
│   │   │   │   │   └── security/
│   │   │   │   │       ├── JwtTokenProvider.java
│   │   │   │   │       ├── JwtAuthenticationFilter.java
│   │   │   │   │       ├── CustomUserDetailsService.java
│   │   │   │   │       └── CustomUserDetails.java
│   │   │   │   │
│   │   │   │   ├── patient/                            # Patient Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── PatientController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── PatientCreateRequest.java
│   │   │   │   │   │   ├── PatientUpdateRequest.java
│   │   │   │   │   │   ├── PatientResponse.java
│   │   │   │   │   │   ├── PatientSummaryResponse.java
│   │   │   │   │   │   ├── AllergyDto.java
│   │   │   │   │   │   ├── EmergencyContactDto.java
│   │   │   │   │   │   └── InsuranceDto.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Patient.java
│   │   │   │   │   │   ├── PatientAllergy.java
│   │   │   │   │   │   ├── EmergencyContact.java
│   │   │   │   │   │   └── PatientInsurance.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── PatientRepository.java
│   │   │   │   │   │   ├── AllergyRepository.java
│   │   │   │   │   │   ├── EmergencyContactRepository.java
│   │   │   │   │   │   └── InsuranceRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── PatientService.java
│   │   │   │   │   │   └── PatientServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── PatientMapper.java
│   │   │   │   │
│   │   │   │   ├── doctor/                             # Doctor Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── DoctorController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── DoctorCreateRequest.java
│   │   │   │   │   │   ├── DoctorUpdateRequest.java
│   │   │   │   │   │   ├── DoctorResponse.java
│   │   │   │   │   │   ├── DoctorSummaryResponse.java
│   │   │   │   │   │   └── AvailabilityDto.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Doctor.java
│   │   │   │   │   │   └── DoctorAvailability.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── DoctorRepository.java
│   │   │   │   │   │   └── DoctorAvailabilityRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── DoctorService.java
│   │   │   │   │   │   └── DoctorServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── DoctorMapper.java
│   │   │   │   │
│   │   │   │   ├── department/                         # Department Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── DepartmentController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── DepartmentRequest.java
│   │   │   │   │   │   └── DepartmentResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   └── Department.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   └── DepartmentRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── DepartmentService.java
│   │   │   │   │   │   └── DepartmentServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── DepartmentMapper.java
│   │   │   │   │
│   │   │   │   ├── appointment/                        # Appointment Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── AppointmentController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── AppointmentCreateRequest.java
│   │   │   │   │   │   ├── AppointmentUpdateRequest.java
│   │   │   │   │   │   └── AppointmentResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   └── Appointment.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   └── AppointmentRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── AppointmentService.java
│   │   │   │   │   │   └── AppointmentServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── AppointmentMapper.java
│   │   │   │   │
│   │   │   │   ├── consultation/                       # Consultation Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── ConsultationController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── ConsultationCreateRequest.java
│   │   │   │   │   │   ├── ConsultationUpdateRequest.java
│   │   │   │   │   │   └── ConsultationResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Consultation.java
│   │   │   │   │   │   └── MedicalRecord.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── ConsultationRepository.java
│   │   │   │   │   │   └── MedicalRecordRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── ConsultationService.java
│   │   │   │   │   │   └── ConsultationServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── ConsultationMapper.java
│   │   │   │   │
│   │   │   │   ├── prescription/                       # Prescription Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── PrescriptionController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── PrescriptionCreateRequest.java
│   │   │   │   │   │   ├── PrescriptionResponse.java
│   │   │   │   │   │   └── PrescriptionItemDto.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Prescription.java
│   │   │   │   │   │   └── PrescriptionItem.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── PrescriptionRepository.java
│   │   │   │   │   │   └── PrescriptionItemRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── PrescriptionService.java
│   │   │   │   │   │   └── PrescriptionServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── PrescriptionMapper.java
│   │   │   │   │
│   │   │   │   ├── pharmacy/                           # Pharmacy Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── PharmacyController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── MedicineCreateRequest.java
│   │   │   │   │   │   ├── MedicineResponse.java
│   │   │   │   │   │   ├── InventoryRequest.java
│   │   │   │   │   │   ├── InventoryResponse.java
│   │   │   │   │   │   └── DispenseRequest.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Medicine.java
│   │   │   │   │   │   └── MedicineInventory.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── MedicineRepository.java
│   │   │   │   │   │   └── MedicineInventoryRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── PharmacyService.java
│   │   │   │   │   │   └── PharmacyServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── PharmacyMapper.java
│   │   │   │   │
│   │   │   │   ├── laboratory/                         # Laboratory Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── LaboratoryController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── LabTestCreateRequest.java
│   │   │   │   │   │   ├── LabTestResponse.java
│   │   │   │   │   │   ├── LabReportCreateRequest.java
│   │   │   │   │   │   └── LabReportResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── LabTest.java
│   │   │   │   │   │   └── LabReport.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── LabTestRepository.java
│   │   │   │   │   │   └── LabReportRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── LaboratoryService.java
│   │   │   │   │   │   └── LaboratoryServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── LaboratoryMapper.java
│   │   │   │   │
│   │   │   │   ├── admission/                          # Admission & Bed Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   ├── AdmissionController.java
│   │   │   │   │   │   ├── RoomController.java
│   │   │   │   │   │   └── BedController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── AdmissionCreateRequest.java
│   │   │   │   │   │   ├── AdmissionResponse.java
│   │   │   │   │   │   ├── DischargeRequest.java
│   │   │   │   │   │   ├── RoomRequest.java
│   │   │   │   │   │   ├── RoomResponse.java
│   │   │   │   │   │   ├── BedRequest.java
│   │   │   │   │   │   └── BedResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Admission.java
│   │   │   │   │   │   ├── Room.java
│   │   │   │   │   │   └── Bed.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── AdmissionRepository.java
│   │   │   │   │   │   ├── RoomRepository.java
│   │   │   │   │   │   └── BedRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── AdmissionService.java
│   │   │   │   │   │   ├── AdmissionServiceImpl.java
│   │   │   │   │   │   ├── RoomService.java
│   │   │   │   │   │   └── RoomServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── AdmissionMapper.java
│   │   │   │   │
│   │   │   │   ├── billing/                            # Billing Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── BillingController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── InvoiceCreateRequest.java
│   │   │   │   │   │   ├── InvoiceResponse.java
│   │   │   │   │   │   ├── InvoiceItemDto.java
│   │   │   │   │   │   ├── PaymentRequest.java
│   │   │   │   │   │   └── PaymentResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── Invoice.java
│   │   │   │   │   │   ├── InvoiceItem.java
│   │   │   │   │   │   └── Payment.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── InvoiceRepository.java
│   │   │   │   │   │   ├── InvoiceItemRepository.java
│   │   │   │   │   │   └── PaymentRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── BillingService.java
│   │   │   │   │   │   └── BillingServiceImpl.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── BillingMapper.java
│   │   │   │   │
│   │   │   │   ├── document/                           # Medical Document Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── DocumentController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── DocumentUploadRequest.java
│   │   │   │   │   │   └── DocumentResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   └── MedicalDocument.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   └── MedicalDocumentRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── DocumentService.java
│   │   │   │   │   │   ├── DocumentServiceImpl.java
│   │   │   │   │   │   └── FileStorageService.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── DocumentMapper.java
│   │   │   │   │
│   │   │   │   ├── ai/                                 # AI Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── AiController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── AiChatRequest.java
│   │   │   │   │   │   ├── AiChatResponse.java
│   │   │   │   │   │   ├── PatientSummaryRequest.java
│   │   │   │   │   │   ├── PatientSummaryResponse.java
│   │   │   │   │   │   └── SearchRequest.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   ├── DocumentChunk.java
│   │   │   │   │   │   ├── Embedding.java
│   │   │   │   │   │   ├── AiConversation.java
│   │   │   │   │   │   └── AiMessage.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   ├── DocumentChunkRepository.java
│   │   │   │   │   │   ├── EmbeddingRepository.java
│   │   │   │   │   │   ├── AiConversationRepository.java
│   │   │   │   │   │   └── AiMessageRepository.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── AiService.java
│   │   │   │   │   │   ├── AiServiceImpl.java
│   │   │   │   │   │   ├── EmbeddingService.java
│   │   │   │   │   │   ├── RagService.java
│   │   │   │   │   │   ├── DocumentProcessingService.java
│   │   │   │   │   │   └── PatientSummaryService.java
│   │   │   │   │   └── mapper/
│   │   │   │   │       └── AiMapper.java
│   │   │   │   │
│   │   │   │   ├── analytics/                          # Analytics Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── AnalyticsController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   ├── DashboardResponse.java
│   │   │   │   │   │   ├── RevenueReportResponse.java
│   │   │   │   │   │   ├── DepartmentStatsResponse.java
│   │   │   │   │   │   └── OccupancyReportResponse.java
│   │   │   │   │   └── service/
│   │   │   │   │       ├── AnalyticsService.java
│   │   │   │   │       └── AnalyticsServiceImpl.java
│   │   │   │   │
│   │   │   │   ├── notification/                       # Notification Module
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   └── NotificationController.java
│   │   │   │   │   ├── dto/
│   │   │   │   │   │   └── NotificationResponse.java
│   │   │   │   │   ├── entity/
│   │   │   │   │   │   └── Notification.java
│   │   │   │   │   ├── repository/
│   │   │   │   │   │   └── NotificationRepository.java
│   │   │   │   │   └── service/
│   │   │   │   │       ├── NotificationService.java
│   │   │   │   │       └── NotificationServiceImpl.java
│   │   │   │   │
│   │   │   │   └── audit/                              # Audit Module
│   │   │   │       ├── controller/
│   │   │   │       │   └── AuditLogController.java
│   │   │   │       ├── dto/
│   │   │   │       │   └── AuditLogResponse.java
│   │   │   │       ├── entity/
│   │   │   │       │   └── AuditLog.java
│   │   │   │       ├── repository/
│   │   │   │       │   └── AuditLogRepository.java
│   │   │   │       └── service/
│   │   │   │           ├── AuditLogService.java
│   │   │   │           └── AuditLogServiceImpl.java
│   │   │   │
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       ├── application-dev.yml
│   │   │       ├── application-prod.yml
│   │   │       └── db/migration/
│   │   │           ├── V1__create_auth_tables.sql
│   │   │           ├── V2__create_patient_tables.sql
│   │   │           ├── V3__create_department_tables.sql
│   │   │           ├── V4__create_doctor_tables.sql
│   │   │           ├── V5__create_appointment_tables.sql
│   │   │           ├── V6__create_consultation_tables.sql
│   │   │           ├── V7__create_prescription_tables.sql
│   │   │           ├── V8__create_pharmacy_tables.sql
│   │   │           ├── V9__create_laboratory_tables.sql
│   │   │           ├── V10__create_admission_tables.sql
│   │   │           ├── V11__create_billing_tables.sql
│   │   │           ├── V12__create_document_tables.sql
│   │   │           ├── V13__create_ai_tables.sql
│   │   │           ├── V14__create_audit_notification_tables.sql
│   │   │           └── V15__seed_data.sql
│   │   │
│   │   └── test/
│   │       └── java/com/aihms/
│   │           ├── auth/
│   │           ├── patient/
│   │           ├── doctor/
│   │           ├── appointment/
│   │           └── ...
│   │
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/                         # React Application
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── nginx/
│   └── nginx.conf
└── README.md
```

---

## 6.2 Module Summary

| # | Module         | Controllers | Services | Entities | Repositories | DTOs  |
|---|----------------|-------------|----------|----------|--------------|-------|
| 1 | Auth           | 1           | 1        | 3        | 3            | 5     |
| 2 | Patient        | 1           | 1        | 4        | 4            | 7     |
| 3 | Doctor         | 1           | 1        | 2        | 2            | 5     |
| 4 | Department     | 1           | 1        | 1        | 1            | 2     |
| 5 | Appointment    | 1           | 1        | 1        | 1            | 3     |
| 6 | Consultation   | 1           | 1        | 2        | 2            | 3     |
| 7 | Prescription   | 1           | 1        | 2        | 2            | 3     |
| 8 | Pharmacy       | 1           | 1        | 2        | 2            | 5     |
| 9 | Laboratory     | 1           | 1        | 2        | 2            | 4     |
| 10| Admission/Bed  | 3           | 2        | 3        | 3            | 7     |
| 11| Billing        | 1           | 1        | 3        | 3            | 5     |
| 12| Document       | 1           | 2        | 1        | 1            | 2     |
| 13| AI             | 1           | 5        | 4        | 4            | 5     |
| 14| Analytics      | 1           | 1        | -        | -            | 4     |
| 15| Notification   | 1           | 1        | 1        | 1            | 1     |
| 16| Audit          | 1           | 1        | 1        | 1            | 1     |
|   | **TOTAL**      | **18**      | **23**   | **32**   | **32**       | **62**|

---

# 7. REST API DESIGN — ALL MODULES

## Base URL

```
http://localhost:8080/api/v1
```

## Standard Response Format

```json
{
    "success": true,
    "message": "Operation successful",
    "data": { ... },
    "timestamp": "2026-08-26T10:42:00"
}
```

```json
{
    "success": true,
    "message": "Records retrieved",
    "data": {
        "content": [ ... ],
        "page": 0,
        "size": 20,
        "totalElements": 142,
        "totalPages": 8
    },
    "timestamp": "2026-08-26T10:42:00"
}
```

---

## 7.1 Authentication APIs

| Method | Endpoint                      | Description                 | Access      |
|--------|-------------------------------|-----------------------------|-------------|
| POST   | /api/v1/auth/register         | Register new user           | PUBLIC      |
| POST   | /api/v1/auth/login            | User login                  | PUBLIC      |
| POST   | /api/v1/auth/refresh-token    | Refresh access token        | PUBLIC      |
| POST   | /api/v1/auth/logout           | Logout (revoke token)       | AUTHENTICATED |
| PUT    | /api/v1/auth/change-password  | Change password             | AUTHENTICATED |
| GET    | /api/v1/auth/me               | Get current user profile    | AUTHENTICATED |
| PUT    | /api/v1/auth/profile          | Update profile              | AUTHENTICATED |

### Request/Response Examples:

**POST /api/v1/auth/login**
```json
// Request
{
    "username": "doctor_rahul",
    "password": "securePassword123"
}

// Response
{
    "success": true,
    "data": {
        "accessToken": "eyJhbGciOiJIUzI1NiIs...",
        "refreshToken": "dGhpcyBpcyBhIHJlZn...",
        "tokenType": "Bearer",
        "expiresIn": 3600,
        "user": {
            "id": 102,
            "username": "doctor_rahul",
            "email": "rahul@hospital.com",
            "firstName": "Rahul",
            "lastName": "Kumar",
            "roles": ["ROLE_DOCTOR"]
        }
    }
}
```

---

## 7.2 Patient APIs

| Method | Endpoint                                | Description                    | Access            |
|--------|-----------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/patients                        | Register new patient           | ADMIN, RECEPTIONIST |
| GET    | /api/v1/patients                        | List all patients (paginated)  | ADMIN, DOCTOR, RECEPTIONIST |
| GET    | /api/v1/patients/{id}                   | Get patient details            | ADMIN, DOCTOR, NURSE, PATIENT(own) |
| PUT    | /api/v1/patients/{id}                   | Update patient information     | ADMIN, RECEPTIONIST, PATIENT(own) |
| DELETE | /api/v1/patients/{id}                   | Deactivate patient             | ADMIN              |
| GET    | /api/v1/patients/{id}/medical-history   | Get medical history            | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/patients/search                 | Search patients                | ADMIN, DOCTOR, RECEPTIONIST |
| POST   | /api/v1/patients/{id}/allergies         | Add allergy                    | ADMIN, DOCTOR      |
| GET    | /api/v1/patients/{id}/allergies         | Get allergies                  | ADMIN, DOCTOR, NURSE, PATIENT(own) |
| DELETE | /api/v1/patients/{id}/allergies/{aId}   | Remove allergy                 | ADMIN, DOCTOR      |
| POST   | /api/v1/patients/{id}/emergency-contacts | Add emergency contact         | ADMIN, RECEPTIONIST, PATIENT(own) |
| GET    | /api/v1/patients/{id}/emergency-contacts | Get emergency contacts        | ADMIN, RECEPTIONIST, PATIENT(own) |
| PUT    | /api/v1/patients/{id}/insurance         | Update insurance               | ADMIN, RECEPTIONIST, PATIENT(own) |
| GET    | /api/v1/patients/{id}/insurance         | Get insurance info             | ADMIN, RECEPTIONIST, PATIENT(own) |

---

## 7.3 Doctor APIs

| Method | Endpoint                                | Description                    | Access            |
|--------|-----------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/doctors                         | Create doctor profile          | ADMIN              |
| GET    | /api/v1/doctors                         | List all doctors (paginated)   | ALL AUTHENTICATED  |
| GET    | /api/v1/doctors/{id}                    | Get doctor details             | ALL AUTHENTICATED  |
| PUT    | /api/v1/doctors/{id}                    | Update doctor profile          | ADMIN, DOCTOR(own) |
| DELETE | /api/v1/doctors/{id}                    | Deactivate doctor              | ADMIN              |
| GET    | /api/v1/doctors/{id}/availability       | Get doctor availability        | ALL AUTHENTICATED  |
| PUT    | /api/v1/doctors/{id}/availability       | Update availability            | ADMIN, DOCTOR(own) |
| GET    | /api/v1/doctors/{id}/appointments       | Get doctor's appointments      | ADMIN, DOCTOR(own) |
| GET    | /api/v1/doctors/{id}/patients           | Get doctor's patients          | ADMIN, DOCTOR(own) |
| GET    | /api/v1/doctors/department/{deptId}     | Get doctors by department      | ALL AUTHENTICATED  |
| GET    | /api/v1/doctors/search                  | Search doctors                 | ALL AUTHENTICATED  |

---

## 7.4 Department APIs

| Method | Endpoint                                | Description                    | Access            |
|--------|-----------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/departments                     | Create department              | ADMIN              |
| GET    | /api/v1/departments                     | List all departments           | ALL AUTHENTICATED  |
| GET    | /api/v1/departments/{id}                | Get department details         | ALL AUTHENTICATED  |
| PUT    | /api/v1/departments/{id}                | Update department              | ADMIN              |
| DELETE | /api/v1/departments/{id}                | Deactivate department          | ADMIN              |
| GET    | /api/v1/departments/{id}/doctors        | Get department doctors         | ALL AUTHENTICATED  |
| GET    | /api/v1/departments/{id}/stats          | Get department statistics      | ADMIN              |

---

## 7.5 Appointment APIs

| Method | Endpoint                                    | Description                    | Access            |
|--------|---------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/appointments                        | Book appointment               | ADMIN, RECEPTIONIST, PATIENT |
| GET    | /api/v1/appointments                        | List appointments (paginated)  | ADMIN, RECEPTIONIST |
| GET    | /api/v1/appointments/{id}                   | Get appointment details        | ADMIN, DOCTOR, PATIENT(own) |
| PUT    | /api/v1/appointments/{id}                   | Update appointment             | ADMIN, RECEPTIONIST |
| PUT    | /api/v1/appointments/{id}/status            | Update status                  | ADMIN, DOCTOR, RECEPTIONIST |
| PUT    | /api/v1/appointments/{id}/cancel            | Cancel appointment             | ADMIN, RECEPTIONIST, PATIENT(own) |
| GET    | /api/v1/appointments/patient/{patientId}    | Get patient's appointments     | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/appointments/doctor/{doctorId}      | Get doctor's appointments      | ADMIN, DOCTOR(own) |
| GET    | /api/v1/appointments/today                  | Get today's appointments       | ADMIN, DOCTOR, RECEPTIONIST |
| GET    | /api/v1/appointments/available-slots        | Get available time slots       | ALL AUTHENTICATED  |

### Request Example:

**POST /api/v1/appointments**
```json
{
    "patientId": 142,
    "doctorId": 102,
    "departmentId": 1,
    "appointmentDate": "2026-08-28",
    "appointmentTime": "10:30:00",
    "reason": "Chest pain and shortness of breath",
    "type": "IN_PERSON"
}
```

---

## 7.6 Consultation APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/consultations                             | Create consultation            | DOCTOR             |
| GET    | /api/v1/consultations/{id}                        | Get consultation details       | ADMIN, DOCTOR, PATIENT(own) |
| PUT    | /api/v1/consultations/{id}                        | Update consultation            | DOCTOR(own)        |
| GET    | /api/v1/consultations/patient/{patientId}         | Get patient's consultations    | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/consultations/doctor/{doctorId}           | Get doctor's consultations     | ADMIN, DOCTOR(own) |
| POST   | /api/v1/consultations/{id}/medical-record         | Add medical record entry       | DOCTOR             |
| GET    | /api/v1/medical-records/patient/{patientId}       | Get patient's medical records  | ADMIN, DOCTOR, PATIENT(own) |

### Request Example:

**POST /api/v1/consultations**
```json
{
    "appointmentId": 542,
    "patientId": 142,
    "chiefComplaint": "Fever and fatigue for 3 days",
    "historyPresent": "Patient reports high-grade fever (102°F)...",
    "examination": "General examination reveals...",
    "diagnosis": "Viral Fever",
    "diagnosisCode": "B34.9",
    "treatmentPlan": "Symptomatic treatment with...",
    "doctorNotes": "Patient to return if symptoms worsen",
    "followUpDate": "2026-09-02",
    "vitalsBp": "120/80",
    "vitalsPulse": 88,
    "vitalsTemp": 38.5,
    "vitalsWeight": 72.0,
    "vitalsHeight": 175.0,
    "vitalsSpo2": 98
}
```

---

## 7.7 Prescription APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/prescriptions                             | Create prescription            | DOCTOR             |
| GET    | /api/v1/prescriptions/{id}                        | Get prescription details       | ADMIN, DOCTOR, PHARMACIST, PATIENT(own) |
| PUT    | /api/v1/prescriptions/{id}                        | Update prescription            | DOCTOR(own)        |
| GET    | /api/v1/prescriptions/patient/{patientId}         | Get patient's prescriptions    | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/prescriptions/pending                     | Get pending prescriptions      | PHARMACIST         |
| PUT    | /api/v1/prescriptions/{id}/dispense               | Mark as dispensed              | PHARMACIST         |

### Request Example:

**POST /api/v1/prescriptions**
```json
{
    "consultationId": 301,
    "patientId": 142,
    "notes": "Take after meals",
    "items": [
        {
            "medicineId": 234,
            "dosage": "500mg",
            "frequency": "Twice daily",
            "duration": "7 days",
            "route": "ORAL",
            "instructions": "Take after meals with water",
            "quantity": 14
        },
        {
            "medicineId": 189,
            "dosage": "650mg",
            "frequency": "As needed (max 3/day)",
            "duration": "5 days",
            "route": "ORAL",
            "instructions": "Take for fever above 100°F",
            "quantity": 15
        }
    ]
}
```

---

## 7.8 Pharmacy APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/pharmacy/medicines                        | Add medicine                   | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/medicines                        | List all medicines             | ADMIN, PHARMACIST, DOCTOR |
| GET    | /api/v1/pharmacy/medicines/{id}                   | Get medicine details           | ADMIN, PHARMACIST, DOCTOR |
| PUT    | /api/v1/pharmacy/medicines/{id}                   | Update medicine                | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/medicines/search                 | Search medicines               | ADMIN, PHARMACIST, DOCTOR |
| POST   | /api/v1/pharmacy/inventory                        | Add inventory batch            | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/inventory                        | List inventory                 | ADMIN, PHARMACIST  |
| PUT    | /api/v1/pharmacy/inventory/{id}                   | Update inventory               | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/inventory/low-stock              | Get low stock alerts           | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/inventory/expiring               | Get expiring medicines         | ADMIN, PHARMACIST  |
| GET    | /api/v1/pharmacy/inventory/expired                | Get expired medicines          | ADMIN, PHARMACIST  |
| POST   | /api/v1/pharmacy/dispense                         | Dispense medicine              | PHARMACIST         |

---

## 7.9 Laboratory APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/lab/tests                                 | Create lab test request        | DOCTOR             |
| GET    | /api/v1/lab/tests                                 | List lab tests (paginated)     | ADMIN, LAB_TECH    |
| GET    | /api/v1/lab/tests/{id}                            | Get lab test details           | ADMIN, DOCTOR, LAB_TECH, PATIENT(own) |
| PUT    | /api/v1/lab/tests/{id}/status                     | Update test status             | LAB_TECH           |
| PUT    | /api/v1/lab/tests/{id}/collect-sample             | Mark sample collected          | LAB_TECH           |
| GET    | /api/v1/lab/tests/patient/{patientId}             | Get patient's lab tests        | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/lab/tests/pending                         | Get pending tests              | LAB_TECH           |
| POST   | /api/v1/lab/reports                               | Create lab report              | LAB_TECH           |
| GET    | /api/v1/lab/reports/{id}                          | Get lab report                 | ADMIN, DOCTOR, LAB_TECH, PATIENT(own) |
| GET    | /api/v1/lab/reports/patient/{patientId}           | Get patient's lab reports      | ADMIN, DOCTOR, PATIENT(own) |
| PUT    | /api/v1/lab/reports/{id}/verify                   | Verify lab report              | LAB_TECH           |
| POST   | /api/v1/lab/reports/{id}/upload                   | Upload report file             | LAB_TECH           |

### Request Example:

**POST /api/v1/lab/reports**
```json
{
    "labTestId": 891,
    "resultData": {
        "hemoglobin": { "value": 13.2, "unit": "g/dL", "min": 13.0, "max": 17.0 },
        "wbc": { "value": 7800, "unit": "/μL", "min": 4000, "max": 11000 },
        "rbc": { "value": 4.8, "unit": "million/μL", "min": 4.5, "max": 5.5 },
        "platelets": { "value": 240000, "unit": "/μL", "min": 150000, "max": 400000 }
    },
    "summary": "All values within normal range",
    "interpretation": "Complete blood count shows normal values. No abnormalities detected.",
    "isAbnormal": false
}
```

---

## 7.10 Admission & Bed Management APIs

| Method | Endpoint                                    | Description                    | Access            |
|--------|---------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/admissions                          | Admit patient                  | ADMIN, DOCTOR, RECEPTIONIST |
| GET    | /api/v1/admissions                          | List admissions                | ADMIN, DOCTOR      |
| GET    | /api/v1/admissions/{id}                     | Get admission details          | ADMIN, DOCTOR, NURSE, PATIENT(own) |
| PUT    | /api/v1/admissions/{id}/discharge           | Discharge patient              | ADMIN, DOCTOR      |
| GET    | /api/v1/admissions/current                  | Get current admissions         | ADMIN, DOCTOR, NURSE |
| GET    | /api/v1/admissions/patient/{patientId}      | Get patient admissions         | ADMIN, DOCTOR, PATIENT(own) |
| POST   | /api/v1/rooms                               | Create room                    | ADMIN              |
| GET    | /api/v1/rooms                               | List rooms                     | ADMIN, RECEPTIONIST |
| PUT    | /api/v1/rooms/{id}                          | Update room                    | ADMIN              |
| POST   | /api/v1/beds                                | Create bed                     | ADMIN              |
| GET    | /api/v1/beds                                | List beds                      | ADMIN, RECEPTIONIST |
| GET    | /api/v1/beds/available                      | Get available beds             | ADMIN, RECEPTIONIST |
| PUT    | /api/v1/beds/{id}/status                    | Update bed status              | ADMIN, NURSE       |

---

## 7.11 Billing APIs

| Method | Endpoint                                    | Description                    | Access            |
|--------|---------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/billing/invoices                    | Generate invoice               | ADMIN, RECEPTIONIST |
| GET    | /api/v1/billing/invoices                    | List invoices                  | ADMIN              |
| GET    | /api/v1/billing/invoices/{id}               | Get invoice details            | ADMIN, RECEPTIONIST, PATIENT(own) |
| PUT    | /api/v1/billing/invoices/{id}               | Update invoice                 | ADMIN              |
| GET    | /api/v1/billing/invoices/patient/{patientId} | Get patient's invoices        | ADMIN, PATIENT(own) |
| POST   | /api/v1/billing/payments                    | Record payment                 | ADMIN, RECEPTIONIST |
| GET    | /api/v1/billing/payments/invoice/{invoiceId} | Get invoice payments          | ADMIN, RECEPTIONIST |
| GET    | /api/v1/billing/invoices/pending            | Get pending invoices           | ADMIN              |
| GET    | /api/v1/billing/revenue/daily               | Daily revenue report           | ADMIN              |
| GET    | /api/v1/billing/revenue/monthly             | Monthly revenue report         | ADMIN              |

---

## 7.12 Medical Document APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/documents/upload                          | Upload document                | ADMIN, DOCTOR, NURSE |
| GET    | /api/v1/documents/{id}                            | Get document metadata          | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/documents/{id}/download                   | Download document file         | ADMIN, DOCTOR, PATIENT(own) |
| GET    | /api/v1/documents/patient/{patientId}             | Get patient's documents        | ADMIN, DOCTOR, PATIENT(own) |
| DELETE | /api/v1/documents/{id}                            | Delete document                | ADMIN              |

---

## 7.13 AI Assistant APIs

| Method | Endpoint                                          | Description                    | Access            |
|--------|---------------------------------------------------|--------------------------------|--------------------|
| POST   | /api/v1/ai/chat                                   | Send chat message              | ALL AUTHENTICATED  |
| GET    | /api/v1/ai/conversations                          | List user's conversations      | ALL AUTHENTICATED  |
| GET    | /api/v1/ai/conversations/{id}                     | Get conversation messages      | ALL AUTHENTICATED(own) |
| DELETE | /api/v1/ai/conversations/{id}                     | Delete conversation            | ALL AUTHENTICATED(own) |
| POST   | /api/v1/ai/patient/{patientId}/summary            | Generate patient summary       | DOCTOR             |
| POST   | /api/v1/ai/search                                 | AI-powered intelligent search  | DOCTOR, ADMIN      |
| POST   | /api/v1/ai/documents/{patientId}/search           | Search patient documents (RAG) | DOCTOR             |
| GET    | /api/v1/ai/analytics/insights                     | Get AI operational insights    | ADMIN              |

### Request/Response Examples:

**POST /api/v1/ai/chat**
```json
// Request
{
    "conversationId": null,
    "message": "When is my next appointment?",
    "patientId": null
}

// Response
{
    "success": true,
    "data": {
        "conversationId": 45,
        "response": "Your next appointment is scheduled for August 28, 2026 at 10:30 AM with Dr. Rahul Kumar (Cardiology Department).",
        "sources": [
            {
                "type": "APPOINTMENT",
                "id": 542,
                "description": "Appointment APT-000542"
            }
        ]
    }
}
```

**POST /api/v1/ai/patient/{patientId}/summary**
```json
// Response
{
    "success": true,
    "data": {
        "patientId": "PAT-2026-00142",
        "patientName": "Arun Kumar",
        "summary": "## Patient Medical Summary\n\n### Overview\nMale, 34 years old. Blood Group: B+.\n\n### Consultation History\nThe patient has attended 4 consultations during the previous 12 months.\n\n### Recent Diagnoses\n- Viral Fever (Aug 2026)\n- Hypertension Stage 1 (May 2026)\n\n### Current Medications\n- Amlodipine 5mg (daily)\n- Paracetamol 650mg (as needed)\n\n### Laboratory Findings\n- CBC (Aug 2026): All normal\n- Lipid Panel (Jun 2026): LDL slightly elevated (145 mg/dL)\n\n### Allergies\n- Penicillin (Severe)\n\n### Important Notes\n- Family history of hypertension\n- Regular follow-up recommended for BP monitoring",
        "generatedAt": "2026-08-26T10:42:00",
        "sourcesUsed": 12
    }
}
```

---

## 7.14 Analytics & Dashboard APIs

| Method | Endpoint                                          | Description                    | Access |
|--------|---------------------------------------------------|--------------------------------|--------|
| GET    | /api/v1/analytics/dashboard                       | Get dashboard statistics       | ADMIN  |
| GET    | /api/v1/analytics/patients/daily                  | Daily patient statistics       | ADMIN  |
| GET    | /api/v1/analytics/revenue/monthly                 | Monthly revenue chart data     | ADMIN  |
| GET    | /api/v1/analytics/departments/workload            | Department workload            | ADMIN  |
| GET    | /api/v1/analytics/beds/occupancy                  | Bed occupancy statistics       | ADMIN  |
| GET    | /api/v1/analytics/appointments/stats              | Appointment statistics         | ADMIN  |
| GET    | /api/v1/analytics/pharmacy/consumption            | Medicine consumption stats     | ADMIN  |
| GET    | /api/v1/analytics/lab/workload                    | Laboratory workload            | ADMIN  |

### Response Example:

**GET /api/v1/analytics/dashboard**
```json
{
    "success": true,
    "data": {
        "patientsToday": 142,
        "appointmentsToday": 87,
        "availableDoctors": 24,
        "availableBeds": 31,
        "emergencyPatients": 12,
        "pendingLabReports": 18,
        "lowStockMedicines": 7,
        "pendingBills": 23,
        "totalRevenue": {
            "today": 125000.00,
            "thisMonth": 3456000.00
        },
        "recentAdmissions": 5,
        "dischargesThisWeek": 14
    }
}
```

---

## 7.15 Notification APIs

| Method | Endpoint                                    | Description                    | Access            |
|--------|---------------------------------------------|--------------------------------|--------------------|
| GET    | /api/v1/notifications                       | Get user's notifications       | ALL AUTHENTICATED  |
| GET    | /api/v1/notifications/unread                | Get unread count               | ALL AUTHENTICATED  |
| PUT    | /api/v1/notifications/{id}/read             | Mark as read                   | ALL AUTHENTICATED  |
| PUT    | /api/v1/notifications/read-all              | Mark all as read               | ALL AUTHENTICATED  |

---

## 7.16 Audit Log APIs

| Method | Endpoint                                    | Description                    | Access |
|--------|---------------------------------------------|--------------------------------|--------|
| GET    | /api/v1/audit-logs                          | List audit logs (paginated)    | ADMIN  |
| GET    | /api/v1/audit-logs/user/{userId}            | Get user's audit trail         | ADMIN  |
| GET    | /api/v1/audit-logs/entity/{type}/{id}       | Get entity's audit trail       | ADMIN  |

---

## 7.17 Complete API Count Summary

| Module                 | GET | POST | PUT | DELETE | TOTAL |
|------------------------|-----|------|-----|--------|-------|
| Authentication         | 2   | 3    | 2   | 0      | 7     |
| Patient                | 6   | 2    | 2   | 2      | 12    |
| Doctor                 | 6   | 1    | 2   | 1      | 10    |
| Department             | 4   | 1    | 1   | 1      | 7     |
| Appointment            | 6   | 1    | 3   | 0      | 10    |
| Consultation           | 3   | 2    | 1   | 0      | 6     |
| Prescription           | 3   | 1    | 2   | 0      | 6     |
| Pharmacy               | 6   | 3    | 2   | 0      | 11    |
| Laboratory             | 6   | 3    | 3   | 0      | 12    |
| Admission & Bed        | 6   | 3    | 3   | 0      | 12    |
| Billing                | 5   | 2    | 1   | 0      | 8     |
| Medical Documents      | 3   | 1    | 0   | 1      | 5     |
| AI Assistant           | 4   | 4    | 0   | 1      | 9     |
| Analytics              | 8   | 0    | 0   | 0      | 8     |
| Notifications          | 2   | 0    | 2   | 0      | 4     |
| Audit Logs             | 3   | 0    | 0   | 0      | 3     |
| **TOTAL**              | **73** | **27** | **24** | **6** | **130** |

---

# 8. SECURITY ARCHITECTURE

## 8.1 Authentication Flow

```
┌───────────┐     ┌──────────────┐     ┌──────────────────┐
│   Client   │────►│  POST /login  │────►│  AuthController   │
│  (React)   │     │              │     │                  │
└───────────┘     └──────────────┘     └────────┬─────────┘
                                                │
                                                ▼
                                    ┌──────────────────┐
                                    │    AuthService    │
                                    │                  │
                                    │ 1. Validate creds│
                                    │ 2. Load user     │
                                    │ 3. Generate JWT  │
                                    │ 4. Store refresh │
                                    │ 5. Audit log     │
                                    └────────┬─────────┘
                                             │
                                             ▼
                                    ┌──────────────────┐
                                    │  JWT Response     │
                                    │                  │
                                    │ Access Token     │
                                    │ (15 min expiry)  │
                                    │                  │
                                    │ Refresh Token    │
                                    │ (7 day expiry)   │
                                    └──────────────────┘
```

## 8.2 JWT Token Structure

```json
{
    "sub": "doctor_rahul",
    "userId": 102,
    "roles": ["ROLE_DOCTOR"],
    "iat": 1724650920,
    "exp": 1724651820
}
```

## 8.3 Role-Based Access Matrix

```
Endpoint Category      | ADMIN | DOCTOR | NURSE | LAB_TECH | PHARMACIST | RECEPTIONIST | PATIENT
-----------------------|-------|--------|-------|----------|------------|--------------|--------
Auth                   |   ✓   |   ✓    |   ✓   |    ✓     |     ✓      |      ✓       |   ✓
Patient CRUD           |   ✓   |   R    |   R   |    -     |     -      |      ✓       |  own
Doctor CRUD            |   ✓   |  own   |   R   |    -     |     -      |      R       |   R
Department             |   ✓   |   R    |   R   |    R     |     R      |      R       |   R
Appointments           |   ✓   |  own   |   R   |    -     |     -      |      ✓       |  own
Consultations          |   ✓   |   ✓    |   R   |    -     |     -      |      -       |  own
Prescriptions          |   ✓   |   ✓    |   R   |    -     |     ✓      |      -       |  own
Pharmacy               |   ✓   |   R    |   -   |    -     |     ✓      |      -       |   -
Laboratory             |   ✓   |   ✓    |   -   |    ✓     |     -      |      -       |  own
Admissions             |   ✓   |   ✓    |   ✓   |    -     |     -      |      ✓       |  own
Billing                |   ✓   |   R    |   -   |    -     |     -      |      ✓       |  own
Documents              |   ✓   |   ✓    |   R   |    -     |     -      |      -       |  own
AI Assistant           |   ✓   |   ✓    |   -   |    -     |     -      |      -       |   ✓
Analytics/Dashboard    |   ✓   |   -    |   -   |    -     |     -      |      -       |   -
Audit Logs             |   ✓   |   -    |   -   |    -     |     -      |      -       |   -

Legend: ✓ = Full access, R = Read only, own = Own data only, - = No access
```

## 8.4 Data Access Rules

```
┌──────────────────────────────────────────────────────────┐
│                   DATA ACCESS RULES                       │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  PATIENT can access:                                     │
│    ✓ Own profile                                         │
│    ✓ Own appointments                                    │
│    ✓ Own medical history                                 │
│    ✓ Own prescriptions                                   │
│    ✓ Own lab reports                                     │
│    ✓ Own invoices                                        │
│    ✓ Own documents                                       │
│    ✗ Other patients' data                                │
│                                                          │
│  DOCTOR can access:                                      │
│    ✓ Own profile                                         │
│    ✓ Authorized patients' data                           │
│    ✓ Own consultations                                   │
│    ✓ Lab reports they requested                          │
│    ✗ Other doctors' patients (unauthorized)              │
│    ✗ Billing management                                  │
│    ✗ Admin operations                                    │
│                                                          │
│  PHARMACIST can access:                                  │
│    ✓ All prescriptions                                   │
│    ✓ Medicine inventory                                  │
│    ✗ Patient medical records                             │
│    ✗ Consultation details                                │
│                                                          │
│  LAB_TECHNICIAN can access:                              │
│    ✓ Lab test requests                                   │
│    ✓ Lab reports                                         │
│    ✗ Patient medical records                             │
│    ✗ Prescriptions                                       │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

# 9. AI MODULE ARCHITECTURE

## 9.1 AI System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      AI MODULE                               │
│                                                             │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐     │
│  │  AI Chat    │  │   Patient    │  │   Intelligent  │     │
│  │  Assistant  │  │   Summary    │  │     Search     │     │
│  └──────┬──────┘  └──────┬───────┘  └───────┬────────┘     │
│         │                │                  │               │
│         └────────────────┼──────────────────┘               │
│                          │                                  │
│                          ▼                                  │
│              ┌──────────────────────┐                       │
│              │    AI Service Layer   │                      │
│              │                      │                       │
│              │  ┌────────────────┐  │                       │
│              │  │   RAG Service  │  │                       │
│              │  └────────┬───────┘  │                       │
│              │           │          │                       │
│              │  ┌────────┴───────┐  │                       │
│              │  │Embedding Svc   │  │                       │
│              │  └────────┬───────┘  │                       │
│              │           │          │                       │
│              │  ┌────────┴───────┐  │                       │
│              │  │Document Proc   │  │                       │
│              │  │   Service      │  │                       │
│              │  └────────────────┘  │                       │
│              └──────────┬───────────┘                       │
│                         │                                   │
│         ┌───────────────┼───────────────┐                   │
│         ▼               ▼               ▼                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Spring AI │  │  pgvector  │  │Apache Tika │            │
│  │  (LLM)    │  │ (Vectors)  │  │(Text Ext.) │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 9.2 RAG Pipeline

```
Step 1: Document Ingestion
    Medical Document Uploaded
           ↓
    Apache Tika → Text Extraction
           ↓
    Text Chunking (512 tokens per chunk with 50 token overlap)
           ↓
    Store chunks in document_chunks table

Step 2: Embedding Generation
    Text Chunk
           ↓
    Spring AI EmbeddingClient
           ↓
    Vector (1536 dimensions)
           ↓
    Store in embeddings table (pgvector)

Step 3: Semantic Search (at query time)
    User Query
           ↓
    Generate Query Embedding
           ↓
    pgvector Cosine Similarity Search
           ↓
    Top-K Relevant Chunks (filtered by patient_id for authorization)
           ↓
    Retrieved Context

Step 4: LLM Response Generation
    Retrieved Context + User Query + System Prompt
           ↓
    Spring AI ChatClient → LLM
           ↓
    AI-Generated Response
           ↓
    Store in ai_messages table
```

## 9.3 Role-Specific AI Behavior

```
┌───────────────────────────────────────────────────┐
│             ROLE-SPECIFIC AI PROMPTS               │
├───────────────────────────────────────────────────┤
│                                                   │
│  PATIENT System Prompt:                           │
│  "You are a hospital assistant helping a patient. │
│   You may only access this patient's own records. │
│   Never provide medical diagnoses or advice.      │
│   Help with appointments, reports, prescriptions."│
│                                                   │
│  DOCTOR System Prompt:                            │
│  "You are a medical assistant helping a doctor.   │
│   You may summarize patient records, retrieve     │
│   lab results, and highlight clinical patterns.   │
│   Always note: clinical decisions remain with     │
│   the doctor."                                    │
│                                                   │
│  ADMIN System Prompt:                             │
│  "You are a hospital operations assistant.        │
│   Help analyze operational data, identify trends, │
│   and provide insights for decision-making.       │
│   Access aggregated, anonymized data only."       │
│                                                   │
└───────────────────────────────────────────────────┘
```

---

# 10. DEVELOPMENT PLAN — STEP BY STEP

## 10.1 Project Phases Overview

```
┌──────────────────────────────────────────────────────────────┐
│                    DEVELOPMENT TIMELINE                       │
│                                                              │
│  Phase 1 ████████████                    Weeks 1-3           │
│  Foundation & Auth                                           │
│                                                              │
│  Phase 2 ████████████████               Weeks 4-7            │
│  Core Hospital Modules                                       │
│                                                              │
│  Phase 3 ████████████████               Weeks 8-11           │
│  Clinical Modules                                            │
│                                                              │
│  Phase 4 ████████████                    Weeks 12-14          │
│  AI Integration                                              │
│                                                              │
│  Phase 5 ████████                        Weeks 15-16          │
│  Frontend Development                                        │
│                                                              │
│  Phase 6 ████████                        Weeks 17-18          │
│  Testing & Deployment                                        │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Foundation & Authentication (Weeks 1-3)

### Week 1: Project Setup

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Initialize Spring Boot project            | Use Spring Initializr with required dependencies  |
| 2 | Configure build dependencies              | Add all Maven/Gradle dependencies                 |
| 3 | Set up project package structure          | Create all 16 module packages                     |
| 4 | Configure application.yml                 | Database, Redis, AI, JWT configurations           |
| 5 | Docker Compose setup                      | PostgreSQL + pgvector + Redis containers          |
| 6 | Database migration setup                  | Configure Flyway + create initial migrations       |
| 7 | Common utilities                          | ApiResponse, exceptions, ID generator              |
| 8 | Global exception handler                  | Centralized error handling                         |

**Maven Dependencies (pom.xml):**
```xml
<!-- Core -->
spring-boot-starter-web
spring-boot-starter-data-jpa
spring-boot-starter-security
spring-boot-starter-validation

<!-- Database -->
postgresql (driver)
flyway-core
spring-boot-starter-data-redis

<!-- AI -->
spring-ai-openai-spring-boot-starter (or Ollama)
spring-ai-pgvector-store-spring-boot-starter

<!-- Utilities -->
lombok
mapstruct
jjwt-api, jjwt-impl, jjwt-jackson (JWT)
springdoc-openapi-starter-webmvc-ui (Swagger)
apache-tika-core, apache-tika-parsers (Document parsing)

<!-- Testing -->
spring-boot-starter-test
spring-security-test
testcontainers
h2 (test database)
```

---

### Week 2: Authentication & Authorization

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create User, Role, RefreshToken entities  | JPA entities with relationships                   |
| 2 | Create auth repositories                  | UserRepository, RoleRepository                    |
| 3 | Implement JWT token provider              | Token generation, validation, extraction          |
| 4 | Implement JWT authentication filter       | Request interception, token validation            |
| 5 | Implement CustomUserDetailsService        | Load user from database                           |
| 6 | Configure Spring Security                 | SecurityFilterChain, CORS, CSRF                   |
| 7 | Implement AuthService                     | Login, register, refresh token, change password   |
| 8 | Create AuthController                     | All authentication endpoints                      |
| 9 | Create auth DTOs                          | Request/response DTOs                             |
| 10| Seed initial roles                        | Flyway migration for default roles                |
| 11| Write unit tests                          | AuthService tests, JWT tests                      |
| 12| Write integration tests                   | Auth API integration tests                        |

---

### Week 3: Audit Logging & Base Infrastructure

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create AuditLog entity & repository       | Audit log data model                              |
| 2 | Implement AuditAspect (AOP)               | Automatic audit logging via annotations           |
| 3 | Create @Auditable annotation              | Custom annotation for audited methods             |
| 4 | Implement AuditLogService                 | Query and filter audit logs                       |
| 5 | Create AuditLogController                 | Admin audit log endpoints                         |
| 6 | Create Notification entity & service      | Notification system                               |
| 7 | Configure Redis caching                   | Cache configuration for frequently accessed data  |
| 8 | Set up Swagger/OpenAPI                    | API documentation                                 |
| 9 | Verify all Phase 1 deliverables           | End-to-end testing                                |

**Milestone 1 Deliverables:**
- ✅ Working Spring Boot application
- ✅ PostgreSQL + Redis running in Docker
- ✅ JWT-based authentication
- ✅ Role-based authorization
- ✅ Audit logging
- ✅ Notification service
- ✅ Swagger API documentation

---

## Phase 2: Core Hospital Modules (Weeks 4-7)

### Week 4: Patient & Department Management

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Department entity, DTO, mapper     | Department data model & mapping                   |
| 2 | Implement DepartmentService               | CRUD operations                                   |
| 3 | Create DepartmentController               | Department REST endpoints                         |
| 4 | Seed default departments                  | Flyway seed data                                  |
| 5 | Create Patient entities (+ allergies, etc.)| Patient, Allergy, EmergencyContact, Insurance     |
| 6 | Implement Patient ID generation           | PAT-YYYY-NNNNN format                            |
| 7 | Implement PatientService                  | Registration, CRUD, search                        |
| 8 | Create PatientController                  | All patient endpoints                             |
| 9 | Role-based patient data access            | Patients see own data, doctors see authorized      |
| 10| Write tests                               | Unit + integration tests                          |

---

### Week 5: Doctor Management

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Doctor entities & DTOs             | Doctor, DoctorAvailability                        |
| 2 | Implement DoctorService                   | CRUD, availability management                     |
| 3 | Create DoctorController                   | All doctor endpoints                              |
| 4 | Availability slot calculation             | Dynamic available slot computation                 |
| 5 | Department-Doctor relationship            | Proper JPA relationship mapping                    |
| 6 | Doctor search by specialization           | Search functionality                              |
| 7 | Write tests                               | Unit + integration tests                          |

---

### Week 6: Appointment Management

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Appointment entity & DTOs          | Appointment data model                            |
| 2 | Implement AppointmentService              | Booking, status management, slot validation        |
| 3 | Slot conflict detection                   | Prevent double-booking                            |
| 4 | Create AppointmentController              | All appointment endpoints                         |
| 5 | Appointment notifications                 | Trigger notifications on booking/cancellation      |
| 6 | Today's appointments query                | Optimized query for daily schedule                 |
| 7 | Write tests                               | Booking flow tests, conflict tests                |

---

### Week 7: Admission & Bed Management

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Room, Bed entities                 | Room/Bed data model                               |
| 2 | Create Admission entity & DTOs            | Admission data model                              |
| 3 | Implement RoomService                     | Room & bed CRUD, availability check               |
| 4 | Implement AdmissionService                | Admit, discharge, transfer                        |
| 5 | Bed status auto-update                    | Automatic status change on admit/discharge         |
| 6 | Controllers for Room, Bed, Admission      | All admission endpoints                           |
| 7 | Seed rooms and beds                       | Flyway seed data                                  |
| 8 | Write tests                               | Admission flow tests                              |

**Milestone 2 Deliverables:**
- ✅ Patient registration and management
- ✅ Department management
- ✅ Doctor management with availability
- ✅ Appointment booking with conflict detection
- ✅ Room and bed management
- ✅ Patient admission and discharge

---

## Phase 3: Clinical Modules (Weeks 8-11)

### Week 8: Consultation & Medical Records

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Consultation entity & DTOs         | Consultation data model with vitals               |
| 2 | Create MedicalRecord entity               | Chronological medical record                      |
| 3 | Implement ConsultationService             | Create, update, link to appointment               |
| 4 | Automatic medical record creation         | Auto-create record entry on consultation          |
| 5 | Create ConsultationController             | All consultation endpoints                        |
| 6 | Patient medical history aggregation       | Chronological history view                        |
| 7 | Write tests                               | Consultation workflow tests                       |

---

### Week 9: Prescription & Pharmacy

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Medicine, Inventory entities       | Pharmacy data model                               |
| 2 | Create Prescription entities              | Prescription with items                           |
| 3 | Implement PharmacyService                 | Medicine CRUD, inventory management               |
| 4 | Low stock detection                       | Automatic alert when qty < min_quantity            |
| 5 | Expiry tracking                           | Scheduled job for expiry alerts                   |
| 6 | Implement PrescriptionService             | Create prescription, dispense flow                |
| 7 | Inventory auto-deduction                  | Reduce stock on dispensing                        |
| 8 | Controllers for Pharmacy & Prescription   | All endpoints                                     |
| 9 | Seed medicines                            | Flyway seed data                                  |
| 10| Write tests                               | Inventory management tests                        |

---

### Week 10: Laboratory Management

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create LabTest, LabReport entities        | Laboratory data model                             |
| 2 | Implement LaboratoryService               | Test request, sample, result, report workflow      |
| 3 | Lab report with JSON result data          | Flexible result storage using JSONB               |
| 4 | Report file upload                        | File storage for report PDFs                      |
| 5 | Status transition management              | Proper workflow state machine                     |
| 6 | Create LaboratoryController               | All laboratory endpoints                          |
| 7 | Notifications on report completion        | Notify doctor and patient                         |
| 8 | Write tests                               | Lab workflow tests                                |

---

### Week 11: Billing & Medical Documents

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create Invoice, InvoiceItem, Payment      | Billing data model                                |
| 2 | Implement BillingService                  | Invoice generation, payment recording             |
| 3 | Auto-add items from services              | Link consultation, lab, medicine charges           |
| 4 | Payment tracking & status updates         | Partial payment support                           |
| 5 | Create BillingController                  | All billing endpoints                             |
| 6 | Create MedicalDocument entity             | Document data model                               |
| 7 | Implement FileStorageService              | Local/S3 file storage                             |
| 8 | Implement DocumentService                 | Upload, download, list                            |
| 9 | Create DocumentController                 | All document endpoints                            |
| 10| Write tests                               | Billing calculation tests, upload tests            |

**Milestone 3 Deliverables:**
- ✅ Doctor consultations with vitals
- ✅ Medical record management
- ✅ Prescription creation and dispensing
- ✅ Pharmacy with inventory management
- ✅ Laboratory test workflow
- ✅ Billing with auto-calculation
- ✅ Medical document upload/download

---

## Phase 4: AI Integration (Weeks 12-14)

### Week 12: Document Processing & RAG Setup

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Configure Spring AI                       | LLM provider configuration                       |
| 2 | Set up pgvector extension                 | Enable vector extension in PostgreSQL              |
| 3 | Create DocumentChunk, Embedding entities  | RAG data model                                    |
| 4 | Implement DocumentProcessingService       | Apache Tika text extraction                       |
| 5 | Implement text chunking                   | Split documents into 512-token chunks             |
| 6 | Implement EmbeddingService                | Generate and store embeddings                     |
| 7 | Auto-process documents on upload          | Async processing pipeline                         |
| 8 | Implement vector similarity search        | pgvector cosine similarity queries                |
| 9 | Write tests                               | Chunking tests, embedding tests                   |

---

### Week 13: AI Assistant Implementation

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create AIConversation, AIMessage entities | Conversation data model                           |
| 2 | Implement RagService                      | Query → embed → search → context → LLM → response |
| 3 | Implement PatientSummaryService           | Aggregate patient data → LLM → summary            |
| 4 | Role-based system prompts                 | Different AI behavior per role                    |
| 5 | Patient AI assistant                      | Own data queries only                             |
| 6 | Doctor AI assistant                       | Patient summary, document search                  |
| 7 | Implement AiService                       | Chat, conversation management                    |
| 8 | Create AiController                       | All AI endpoints                                  |
| 9 | Write tests                               | AI service tests, authorization tests             |

---

### Week 14: Analytics & AI Insights

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Implement AnalyticsService                | Dashboard statistics queries                      |
| 2 | Daily patient statistics                  | Aggregation queries                               |
| 3 | Revenue reports                           | Monthly/daily revenue calculations                |
| 4 | Department workload analysis              | Appointment and patient distribution              |
| 5 | Bed occupancy tracking                    | Real-time occupancy stats                         |
| 6 | Medicine consumption analytics            | Pharmacy usage patterns                           |
| 7 | Admin AI assistant                        | Natural language operational queries              |
| 8 | Create AnalyticsController                | All analytics endpoints                           |
| 9 | AI intelligent search                     | NL query → structured search                     |
| 10| End-to-end AI testing                     | Full pipeline verification                        |

**Milestone 4 Deliverables:**
- ✅ RAG pipeline with document processing
- ✅ Vector similarity search
- ✅ Patient AI assistant
- ✅ Doctor AI assistant with patient summary
- ✅ Admin AI assistant with operational insights
- ✅ Hospital analytics dashboard data
- ✅ Intelligent search

---

## Phase 5: Frontend Development (Weeks 15-16)

### Week 15: Frontend Setup & Core Pages

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Initialize React project                  | Vite + React + Tailwind CSS                       |
| 2 | Set up project structure                  | Components, pages, API, context                   |
| 3 | Implement authentication pages            | Login, Register                                   |
| 4 | Implement AuthContext                     | JWT storage, role-based routing                   |
| 5 | Create protected routes                   | Role-based page access                            |
| 6 | Implement API service layer               | Axios interceptors, base API calls                |
| 7 | Admin dashboard page                      | Statistics, charts (Chart.js)                     |
| 8 | Patient management pages                  | List, create, view, edit                          |
| 9 | Doctor management pages                   | List, create, view, availability                  |
| 10| Department pages                          | List, manage                                      |

---

### Week 16: Feature Pages & AI Chat

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Appointment booking pages                 | Patient booking flow                              |
| 2 | Consultation pages                        | Doctor creates consultations                      |
| 3 | Prescription pages                        | Create, view, dispense                            |
| 4 | Laboratory pages                          | Request, process, report                          |
| 5 | Pharmacy pages                            | Inventory, alerts                                 |
| 6 | Billing pages                             | Invoice, payment                                  |
| 7 | AI Chat interface                         | Chat widget with role-based behavior              |
| 8 | Patient portal                            | Patient's own dashboard                           |
| 9 | Document upload/view pages                | Medical documents                                 |
| 10| Responsive design verification            | Mobile-friendly layouts                           |

**Milestone 5 Deliverables:**
- ✅ Complete React frontend
- ✅ Role-based dashboards
- ✅ All CRUD pages
- ✅ AI chat interface
- ✅ Responsive design

---

## Phase 6: Testing, Deployment & Documentation (Weeks 17-18)

### Week 17: Testing & Quality Assurance

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Unit test completion (80%+ coverage)      | All services tested                               |
| 2 | Integration test completion               | All API endpoints tested                          |
| 3 | End-to-end workflow tests                 | Complete patient lifecycle test                   |
| 4 | Security testing                          | RBAC verification, JWT edge cases                 |
| 5 | Performance testing                       | API response time benchmarks                      |
| 6 | Bug fixes                                 | Fix issues found during testing                   |
| 7 | Code review & refactoring                 | Clean code, remove technical debt                 |

---

### Week 18: Deployment & Documentation

| # | Task                                      | Description                                       |
|---|-------------------------------------------|---------------------------------------------------|
| 1 | Create backend Dockerfile                 | Multi-stage build                                 |
| 2 | Create frontend Dockerfile                | Build + Nginx                                     |
| 3 | Configure Nginx                           | Reverse proxy, static serving                     |
| 4 | Complete docker-compose.yml               | All services orchestrated                         |
| 5 | Set up Prometheus + Grafana               | Monitoring dashboards                             |
| 6 | Environment variable management           | Secure configuration                              |
| 7 | Write README.md                           | Project overview, setup instructions              |
| 8 | API documentation finalization            | Swagger annotations, examples                     |
| 9 | Architecture documentation                | System diagrams, data flow                        |
| 10| Final deployment verification             | docker-compose up and verify everything works     |

**Milestone 6 (Final) Deliverables:**
- ✅ Fully tested application
- ✅ Docker containerized deployment
- ✅ Nginx reverse proxy
- ✅ Monitoring with Prometheus + Grafana
- ✅ Complete documentation
- ✅ Production-ready system

---

# 11. DEPLOYMENT ARCHITECTURE

## 11.1 Docker Compose Architecture

```
docker-compose.yml
│
├── app (Spring Boot)
│   ├── Port: 8080
│   ├── Depends on: postgres, redis
│   └── Environment: application-prod.yml
│
├── frontend (React + Nginx)
│   ├── Port: 3000
│   └── Serves static React build
│
├── nginx (Reverse Proxy)
│   ├── Port: 80 (→ frontend), 443 (HTTPS)
│   ├── /api/* → app:8080
│   └── /* → frontend:3000
│
├── postgres (PostgreSQL + pgvector)
│   ├── Port: 5432
│   ├── Volume: postgres_data
│   └── Extensions: pgvector
│
├── redis (Redis)
│   ├── Port: 6379
│   └── Volume: redis_data
│
├── prometheus (Metrics)
│   ├── Port: 9090
│   └── Scrapes: app:8080/actuator/prometheus
│
└── grafana (Dashboards)
    ├── Port: 3001
    └── Data source: prometheus
```

## 11.2 docker-compose.yml Overview

```yaml
version: '3.8'

services:
  postgres:
    image: pgvector/pgvector:pg16
    ports: ["5432:5432"]
    environment:
      POSTGRES_DB: aihms
      POSTGRES_USER: aihms_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
    volumes:
      - redis_data:/data

  app:
    build: ./backend
    ports: ["8080:8080"]
    depends_on: [postgres, redis]
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DB_URL: jdbc:postgresql://postgres:5432/aihms
      REDIS_HOST: redis
      AI_API_KEY: ${AI_API_KEY}

  frontend:
    build: ./frontend
    ports: ["3000:80"]

  nginx:
    image: nginx:alpine
    ports: ["80:80"]
    depends_on: [app, frontend]
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf

  prometheus:
    image: prom/prometheus
    ports: ["9090:9090"]

  grafana:
    image: grafana/grafana
    ports: ["3001:3000"]

volumes:
  postgres_data:
  redis_data:
```

---

# 12. APPENDIX

## 12.1 ID Format Standards

| Entity       | Format            | Example          |
|--------------|-------------------|------------------|
| Patient      | PAT-YYYY-NNNNN   | PAT-2026-00142   |
| Doctor       | DOC-NNNNN        | DOC-00102        |
| Appointment  | APT-NNNNNN       | APT-000542       |
| Consultation | CON-NNNNNN       | CON-000301       |
| Prescription | PRX-NNNNNN       | PRX-000187       |
| Medicine     | MED-NNNNN        | MED-00234        |
| Lab Test     | LAB-NNNNN        | LAB-00891        |
| Lab Report   | RPT-NNNNN        | RPT-00654        |
| Invoice      | INV-NNNNN        | INV-00456        |
| Payment      | PAY-NNNNN        | PAY-00321        |
| Admission    | ADM-NNNNN        | ADM-00089        |
| Document     | DOC-NNNNN        | DOC-00045        |

## 12.2 Status Enumerations

### Appointment Status
```
SCHEDULED → CONFIRMED → IN_PROGRESS → COMPLETED
                                    → NO_SHOW
         → CANCELLED
```

### Lab Test Status
```
REQUESTED → SAMPLE_COLLECTED → PROCESSING → COMPLETED
                                          → CANCELLED
```

### Invoice Status
```
PENDING → PARTIALLY_PAID → PAID
       → CANCELLED
```

### Bed Status
```
AVAILABLE → OCCUPIED → AVAILABLE
         → RESERVED → OCCUPIED
         → MAINTENANCE → AVAILABLE
```

### Admission Status
```
ADMITTED → DISCHARGED
        → TRANSFERRED
```

## 12.3 Estimated Metrics

| Metric                        | Count |
|-------------------------------|-------|
| Database Tables               | 33    |
| JPA Entities                  | 32    |
| REST API Endpoints            | 130   |
| Spring Services               | 23    |
| Controllers                   | 18    |
| DTOs                          | 62    |
| Repositories                  | 32    |
| Flyway Migrations             | 15    |
| User Roles                    | 7     |
| Modules                       | 16    |

---

## 12.4 Future Enhancements (Post-MVP)

| Enhancement                      | Description                                   |
|----------------------------------|-----------------------------------------------|
| WebSocket for real-time updates  | Live notifications, dashboard updates         |
| SMS/Email notifications          | Appointment reminders, report notifications   |
| Multi-language support           | i18n for frontend                             |
| Telemedicine integration         | Video consultations                           |
| Insurance claim management       | Automated insurance processing                |
| Blood bank management            | Blood inventory, donation tracking            |
| Operation theater scheduling     | Surgery planning and scheduling               |
| Mobile application               | React Native or Flutter companion app         |
| Report export (PDF)              | Generate printable medical reports            |
| Multi-hospital support           | Hospital chain management                     |

---

## Document End

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    AI HOSPITAL MANAGEMENT SYSTEM
    Complete Design & Architecture Document
    Version 1.0 | August 2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
