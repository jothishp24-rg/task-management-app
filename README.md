# TaskFlow – Task Management App

React + Vite frontend, Spring Boot 3.4.5 (Java 21) backend, PostgreSQL, JWT login.

## What you need (Windows)
- JDK 21, Maven 3.9+, Node.js 20+ (LTS), PostgreSQL 14+ with pgAdmin, VS Code.
- Check in a terminal: `java -version`, `mvn -v`, `node -v`.

## 1. Create the database
Open pgAdmin → right-click Databases → Create → Database → name it **taskmanager**.
(Tables are created automatically when the backend starts. `docs/schema.sql` is optional.)

## 2. Start the backend
```
cd backend
copy .env.example .env
```
Open `backend\.env` and set `DB_PASSWORD` (your postgres password) and `JWT_SECRET` (any random text, 32+ characters).
```
mvn spring-boot:run
```
Wait for `Started TaskFlowApplication`. API runs at http://localhost:8080.

## 3. Start the frontend (second terminal)
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Click **Create account**, then add tasks. There are no built-in demo users: register two accounts to confirm each user only sees their own tasks.

## Troubleshooting
- `password authentication failed`: wrong `DB_PASSWORD` in `backend\.env`.
- `JWT_SECRET must be set`: `.env` is missing or not inside the `backend` folder.
- Browser shows "Cannot reach the server": backend isn't running, or `frontend/.env` has the wrong `VITE_API_BASE_URL`.
- CORS error: `CORS_ALLOWED_ORIGINS` must match the frontend address exactly (`http://localhost:5173`).
- Port 8080 busy: set `PORT=8081` in `.env` and update `frontend/.env`.

## Project layout
`backend/` Spring Boot API · `frontend/` React app · `docs/` API, schema, deployment.
See `docs/API.md` and `docs/DEPLOYMENT.md`. Forgot/reset password is not included (it needs an email service).
