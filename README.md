# Task Manager API

A lightweight Express-based task manager API using in-memory task storage backed by `task.json`.

## Features

- RESTful task CRUD endpoints
- Optional filtering by completion status with `completed=true|false`
- Optional creation-date sorting with `sort=createdAt`
- Priority support for tasks (`low`, `medium`, `high`)
- Priority-based retrieval via `GET /tasks/priority/:level`
- Input validation for task payloads, query parameters, task IDs, and priority levels
- Centralized error handling with custom API errors
- Global route fallback for 404 responses
- Test coverage via `tap` and `supertest`

## Requirements

- Node.js 18+
- npm

## Setup

1. Install dependencies:

    ```bash
    npm install
    ```

2. Copy environment variables:

    ```bash
    cp .env.sample .env
    ```

3. Start the app:

    ```bash
    node server.js
    ```

## API Endpoints

Base URL: `http://localhost:3000`

### `GET /tasks`

List tasks. Optional query: `completed=true|false`, `sort=createdAt`.

```bash
curl "http://localhost:3000/tasks?completed=false&sort=createdAt"
```

### `GET /tasks/priority/:level`

Filter by priority (`low` | `medium` | `high`).

```bash
curl http://localhost:3000/tasks/priority/high
```

### `GET /tasks/:id`

```bash
curl http://localhost:3000/tasks/1
```

### `POST /tasks`

Create a task. Body: `title`, `description`, `completed`; `priority` optional (defaults to `medium`).

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","description":"Details","completed":false,"priority":"high"}'
```

### `PUT /tasks/:id`

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","description":"Updated details","completed":true,"priority":"low"}'
```

### `DELETE /tasks/:id`

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Response Format

Successful responses return the raw resource or collection. Error responses use a consistent JSON shape with `status`, `statusCode`, and `message`.

## Testing

Automated tests:

```bash
npm test
```

Or use the curl examples above after starting the server.
## Project Structure

- `app.js` – Express application and middleware wiring
- `server.js` – Server bootstrap file
- `routes/task.route.js` – Task route definitions
- `controllers/task.controller.js` – Task request handlers
- `models/task.model.js` – In-memory task persistence logic
- `middlewares/` – Validation and error handling middleware
- `utils/response.util.js` – Shared response helpers
- `utils/task.constants.js` – Shared priority constants and normalization logic
- `validators/task.validator.js` – Shared validation helpers
- `test/server.test.js` – API integration tests
- `task.json` – Seed task data

## Notes

- This API uses in-memory persistence and is intended for learning or demo purposes.
- The task list is seeded from `task.json` and changes are not persisted across restarts.
- Priority values are normalized to `low`, `medium`, or `high` when creating or updating tasks.
