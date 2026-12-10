# TaskFlow API

Base URL: `http://localhost:8080/api`. All endpoints except register/login need `Authorization: Bearer <token>`.
The server identifies the user from the token only. Another user's task returns `404`.

| Method | Path | Body / query | Success |
|---|---|---|---|
| POST | /auth/register | `{name,email,password(8+)}` | 201 `{token,user}` |
| POST | /auth/login | `{email,password}` | 200 `{token,user}` |
| GET | /auth/me | | 200 `{id,name,email}` |
| POST | /tasks | `{title,description?,status?,priority?,dueDate?}` | 201 task |
| GET | /tasks | `?search&status&priority&sortBy(createdAt\|dueDate\|priority\|title\|status)&dir(asc\|desc)` | 200 [task] |
| GET | /tasks/{id} | | 200 task |
| PUT | /tasks/{id} | same as create | 200 task |
| PATCH | /tasks/{id}/status | `{status}` | 200 task |
| DELETE | /tasks/{id} | | 204 |
| GET | /dashboard/stats | | 200 `{total,todo,inProgress,completed,overdue,completionPercentage,recentTasks,upcomingDeadlines}` |

Status: `TODO`, `IN_PROGRESS`, `COMPLETED`. Priority: `LOW`, `MEDIUM`, `HIGH`. Dates: `YYYY-MM-DD`.
Errors: `{status,message,fieldErrors?}` with 400 (validation), 401 (no/invalid token or bad login), 404, 409 (email exists).
