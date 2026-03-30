# TaskHCL2 - Full-Stack Todo Management App

A production-style starter project for managing tasks with:
- ASP.NET Core Web API + MVC (backend)
- Angular standalone app (frontend)
- MySQL + Entity Framework Core (data layer)

This repository is organized as a full-stack workspace where the Angular UI consumes the REST API exposed by the backend.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Configuration Notes](#configuration-notes)
- [Validation Rules](#validation-rules)
- [Developer Commands](#developer-commands)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [GitHub Workflow](#github-workflow)
- [License](#license)

## Overview

The application supports complete todo lifecycle management:
- Create tasks
- Read all tasks and single task details
- Update task content and completion status
- Delete tasks

The backend follows a layered architecture (Controller -> Service -> Repository -> DbContext) to keep business logic isolated from data access concerns.

## Architecture

### Backend (Task.API)

- REST API under `/api/tasks`
- Service layer for business logic (`ITaskService`, `TaskService`)
- Repository layer for persistence (`ITaskRepository`, `TaskRepository`)
- Entity Framework Core with MySQL provider
- Swagger / OpenAPI enabled in Development
- MVC controller included for server-rendered task list view

### Frontend (Todo-ui)

- Angular standalone components and router
- Reactive forms for create/edit pages
- HttpClient service abstraction (`TodoService`)
- Signal-based state updates and refresh trigger

## Tech Stack

### Backend

- .NET 10 (`net10.0`)
- ASP.NET Core
- Entity Framework Core 10
- MySQL (via `MySql.EntityFrameworkCore`)
- Swashbuckle (Swagger UI)

### Frontend

- Angular 21
- TypeScript 5.9
- RxJS 7
- Bootstrap 5
- Vitest

## Project Structure

~~~text
TaskHCL2/
├─ Task.API/
│  ├─ Task.API.slnx
│  └─ Task.API/
│     ├─ Controllers/
│     ├─ Models/
│     ├─ Repositories/
│     ├─ Services/
│     ├─ Views/
│     ├─ Program.cs
│     └─ appsettings.json
└─ Todo-ui/
   ├─ src/
   │  └─ app/
   │     ├─ components/
   │     ├─ Models/
   │     ├─ services/
   │     ├─ app.config.ts
   │     └─ app.routes.ts
   ├─ angular.json
   └─ package.json
~~~

## Getting Started

### Prerequisites

Install the following tools before running the project:
- .NET SDK 10
- Node.js 20+ and npm
- MySQL Server 8+

### 1) Configure Database

Create a database in MySQL:

~~~sql
CREATE DATABASE ToDoDb;
~~~

Then update the backend connection string in:
- `Task.API/Task.API/appsettings.json`

Current key used by the app:

~~~json
"ConnectionStrings": {
  "DefaultConnection": "server=localhost;port=3306;database=ToDoDb;user=YOUR_USER;password=YOUR_PASSWORD;"
}
~~~

Important: connection settings also exist in `ToDoDbContext.OnConfiguring`. Keep both in sync or remove hardcoded connection details and rely on configuration only.

### 2) Run Backend API

From workspace root:

~~~bash
cd Task.API/Task.API
dotnet restore
dotnet run --launch-profile https
~~~

Default backend URLs:
- `https://localhost:7268`
- `http://localhost:5041`

Swagger UI:
- `https://localhost:7268/swagger`

### 3) Run Frontend

In a second terminal:

~~~bash
cd Todo-ui
npm install
npm start
~~~

Frontend URL:
- `http://localhost:4200`

The UI currently calls:
- `https://localhost:7268/api/tasks`

If your backend runs on a different URL/port, update `Todo-ui/src/app/services/todo.ts`.

## API Endpoints

Base route: `/api/tasks`

- `GET /api/tasks` -> Get all tasks
- `GET /api/tasks/{id}` -> Get task by id
- `POST /api/tasks` -> Create task
- `PUT /api/tasks/{id}` -> Update task
- `DELETE /api/tasks/{id}` -> Delete task

### Example: Create Task

~~~http
POST /api/tasks
Content-Type: application/json

{
  "title": "Prepare project README",
  "description": "Add setup steps and API docs"
}
~~~

### Example: Update Task

~~~http
PUT /api/tasks/1
Content-Type: application/json

{
  "title": "Prepare project README",
  "description": "Update with architecture details",
  "isCompleted": true
}
~~~

## Configuration Notes

- CORS is currently configured with an allow-all policy in `Program.cs` (development-friendly, not production-safe).
- Swagger/OpenAPI is enabled in Development environment.
- HTTPS is enabled for backend launch profile.

## Validation Rules

Server-side DTO validation:
- `title` is required
- `title` min length: 3
- `title` max length: 255
- `description` max length: 500

## Developer Commands

### Backend

~~~bash
cd Task.API/Task.API
dotnet build
~~~

### Frontend

~~~bash
cd Todo-ui
npm run build
npm test
~~~

## Roadmap

Suggested next improvements:
- Move secrets and connection strings to environment variables/user secrets
- Add EF Core migrations and database initialization scripts
- Add authentication and authorization
- Add backend and frontend automated tests for CRUD flows
- Add CI pipeline (build + test + lint)

## Contributing

Contributions are welcome. For smooth collaboration:
- Fork the repository
- Create a feature branch from `main`
- Keep changes focused and include clear commit messages
- Run backend and frontend build/tests before opening a PR
- Open a Pull Request with a short problem statement, solution summary, and testing notes

## GitHub Workflow

Recommended branch naming:
- `feature/<short-description>`
- `fix/<short-description>`
- `chore/<short-description>`

Recommended Pull Request checklist:
- Link related issue (if available)
- Include screenshots or short recording for UI changes
- Confirm API contract changes in README/Swagger
- Confirm local verification:
  - `dotnet build` in backend
  - `npm run build` and `npm test` in frontend

## License

No license file is currently included in this repository.

If you plan to publish this project publicly on GitHub, add a `LICENSE` file (for example MIT, Apache-2.0, or GPL-3.0) to define usage terms clearly.

---

If you want, this README can be extended with deployment docs (Docker, Azure App Service, or GitHub Actions) in a follow-up update.
