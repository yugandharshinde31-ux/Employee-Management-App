# PeopleDesk – Employee Management Frontend

React + Vite frontend for the supplied Spring Boot Employee Management backend.

## Backend API used

Base URL: `http://localhost:8181`

- `POST /register` – register with `firstName`, `lastName`, `username`, `password`
- `POST /login` – login with `username`, `password`
- `GET /getAllEmps` – list employees
- `POST /addEmployee` – create `{ name, department, salary }`
- `GET /getEmp/{id}` – get one employee
- `PUT /updateEmp` – update `{ id, name, department, salary }`
- `DELETE /deleteEmp/{id}` – delete employee

The backend uses an HTTP session for authentication. Requests therefore use `credentials: 'include'` so the browser sends the session cookie.

## Requirements

- Node.js LTS (includes npm)
- Java JDK 17
- MySQL Server and MySQL Workbench
- Git
- VS Code (recommended)

## Run frontend

1. Open this folder in VS Code.
2. Open Terminal → New Terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (normally `http://localhost:5173`).

The backend must be running at `http://localhost:8181` first. To change the API address, create `.env` in this folder and add `VITE_API_URL=http://localhost:8181`, then restart Vite.

## Important backend configuration

The supplied backend `application.properties` currently connects to MySQL database `web58newbatch` with username `root` and password `root`. Create that database and change the password to your actual local MySQL password in `application.properties` before running the backend. Never commit real database passwords to a public GitHub repository.

The backend CORS configuration currently allows `http://localhost:5173`. If you deploy the frontend to another domain, add that exact frontend origin to `SecurityConfig.java` and redeploy the backend. Configure the production database and session-cookie settings securely; do not use local database credentials in a public repository.

## Build production frontend

Run `npm run build`. The production files are generated in `dist/`.
