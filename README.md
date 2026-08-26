# AI-Powered Job Portal

An interview-ready Java full-stack job portal for candidates, recruiters, and administrators. The application will provide secure role-based workflows, job search, applications, resume handling, transparent job recommendations, and an AI matching provider abstraction.

## Current status

Phase 1 is complete: the repository contains a Spring Boot backend foundation and a React + Vite frontend foundation. Business entities and features intentionally begin in Phase 2.

## Technology stack

- Java 25, Spring Boot, Maven, Spring Data JPA, Spring Security, MySQL
- React, Vite, React Router, Axios

## Local setup

1. Copy `.env.example` to `.env` and set local values.
2. Create a MySQL database user with access to `ai_job_portal` (the database is created automatically by the JDBC URL when permitted).
3. Start the backend with `mvn spring-boot:run` from `backend`.
4. Start the frontend with `npm install` then `npm run dev` from `frontend`.

The API health endpoint is `GET /api/health`. The frontend is served at `http://localhost:5173`.

## Planned architecture

```mermaid
flowchart LR
  React[React + Vite] -->|REST / JWT| API[Spring Boot API]
  API --> Services[Service layer]
  Services --> Repositories[Spring Data JPA]
  Repositories --> MySQL[(MySQL)]
```

## Documentation

Further architecture, database, and API documents will be introduced with their related implementation phases.
