# Task Tracker

A MERN task tracker with JWT authentication. Signed-in users can manage their own tasks, search and filter the task list, and see counts grouped by status.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer (Vite 8 requirement)
- MongoDB running locally or a MongoDB connection string

## Setup

### Backend

From the repository root:

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and set `MONGO_URI` and a private random `JWT_SECRET`. Then start the API:

```bash
npm run dev
```

The backend listens on port `5000` by default.

### Frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

Use sample accounts and task content when evaluating the app. Do not commit `.env` files, passwords, or keys.

## API endpoints

Task endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register with `name`, `email`, and `password` |
| `POST` | `/api/auth/login` | Log in and receive a JWT |
| `GET` | `/api/tasks` | List tasks; supports `search`, `status`, `priority`, `sort`, `page`, and `limit` query parameters |
| `POST` | `/api/tasks` | Create a task |
| `GET` | `/api/tasks/:id` | Read one task owned by the signed-in user |
| `PUT` | `/api/tasks/:id` | Update one task owned by the signed-in user |
| `DELETE` | `/api/tasks/:id` | Delete one task owned by the signed-in user |
| `GET` | `/api/tasks/summary` | Return task counts grouped by status |

Task fields are `title`, `description`, `status`, `priority`, and `dueDate`. Status values are `pending`, `in-progress`, and `completed`; priority values are `low`, `medium`, and `high`. `dueDate` accepts a date such as `2026-12-30` or an ISO datetime.

## Implementation notes

- Passwords are hashed with bcryptjs. Password hashes are excluded from normal user queries and selected only for login comparison.
- Task reads, updates, and deletes include the authenticated user's ID in the database query.
- The task collection uses a compound `{ user, dueDate }` index for user-scoped due-date ordering. User email also has a unique index.
- Search, filters, sorting, and pagination run on the server. The status summary uses a MongoDB aggregation.
- The frontend stores the JWT in browser local storage and sends it as a bearer token.
- Request bodies are validated with Zod, and API errors return JSON messages with appropriate HTTP status codes.

