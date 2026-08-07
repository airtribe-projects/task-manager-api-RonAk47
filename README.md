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

### `GET /tasks`

Retrieve all tasks.

Query parameters:

- `completed` (optional): `true` or `false` to filter by completion status.
- `sort` (optional): `createdAt` to sort tasks by creation date.

### `GET /tasks/priority/:level`

Retrieve tasks filtered by priority level.

Supported levels:

- `low`
- `medium`
- `high`

### `GET /tasks/:id`

Retrieve a single task by ID.

### `POST /tasks`

Create a new task.

Required JSON body:

```json
{
    "title": "Task title",
    "description": "Task description",
    "completed": false,
    "priority": "medium"
}
```

`priority` is optional and defaults to `medium` if omitted.

### `PUT /tasks/:id`

Update an existing task by ID.

Required JSON body same as POST, with optional `priority` updates.

### `DELETE /tasks/:id`

Delete a task by ID.

## Response Format

Successful responses return the raw resource or collection. Error responses use a consistent JSON shape with `status`, `statusCode`, and `message`.

## Testing

Run the test suite with:

```bash
npm test
```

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
