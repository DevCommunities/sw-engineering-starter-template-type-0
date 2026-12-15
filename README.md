# SW Engineering Starter Template — Type 0: TODO App

This repo is an **assignment**. It contains only two demo videos and this README.
The app itself is gone. **You build it from scratch.**

Watch the videos. They show the finished app. Your job is to replicate it:
same features, same routes, same behavior.

- `docs/demo-api.mp4` — the API being called with `curl` (every route, every response)
- `docs/demo-ui.mp4` — the web UI doing the same operations

## The app

A TODO app with two parts:

1. **API** — NestJS, TypeScript, PostgreSQL via Prisma
2. **Web** — Next.js (React), TypeScript, talks to the API

## Features (what the videos show)

- Create a todo with a title (`completed` defaults to `false`)
- List all todos (newest first)
- Toggle a todo's `completed` on/off
- Delete a todo
- Web page: a text input + Add button, a list with checkboxes and Delete buttons, completed items shown struck-through

## Data model

A todo has exactly:

| field       | type    | notes                  |
| ----------- | ------- | ---------------------- |
| `id`        | string  | UUID, generated        |
| `title`     | string  | required, max 200 chars|
| `completed` | boolean | defaults to `false`    |
| `createdAt` | date    | set on create          |
| `updatedAt` | date    | set on update          |

## API contract

Base URL: `http://localhost:3001`

| Method | Route       | Body                              | Success        | Error                     |
| ------ | ----------- | --------------------------------- | -------------- | ------------------------- |
| POST   | `/todos`    | `{ "title": "..." }` or with `"completed": true` | `201` + todo JSON | `400` invalid body |
| GET    | `/todos`    | —                                 | `200` + array of todos | — |
| GET    | `/todos/:id`| —                                 | `200` + todo JSON | `404` unknown id |
| PATCH  | `/todos/:id`| `{ "title"?, "completed"? }`      | `200` + updated todo | `400` invalid body, `404` unknown id |
| DELETE | `/todos/:id`| —                                 | `204` no body   | `404` unknown id |

Errors are returned as JSON `{ "statusCode", "message", "error" }` (NestJS default).
Invalid `:id` values (not a UUID) return `400`.

## Required folder structure and file list

Your finished project must have this structure (this is the shape of the
original app — no other files are required):

```
project/
├── apps/
│   ├── api/
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── prisma/
│   │   │   │   ├── prisma.module.ts
│   │   │   │   └── prisma.service.ts
│   │   │   └── todos/
│   │   │       ├── todos.module.ts
│   │   │       ├── todos.controller.ts
│   │   │       ├── todos.service.ts
│   │   │       └── dto/
│   │   │           ├── create-todo.dto.ts
│   │   │           └── update-todo.dto.ts
│   │   ├── .env.example
│   │   └── package.json
│   └── web/
│       ├── src/
│       │   ├── app/
│       │   │   ├── layout.tsx
│       │   │   ├── page.tsx
│       │   │   └── globals.css
│       │   └── lib/
│       │       └── todos.ts
│       └── package.json
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

## Rules

- pnpm as package manager
- Strict TypeScript everywhere
- API runs on port `3001`, web on port `3000`
- The web app calls the API in the browser (enable CORS on the API)
- Everything else — tooling choices, styling — is yours
