# TODO Assignment

A monorepo for the TODO CRUD assignment.

- `apps/api` — NestJS + Prisma + PostgreSQL. **You implement `TodosService`.**
- `apps/web` — Next.js. **You build the UI.**

## Setup

```bash
pnpm install
docker compose up -d        # start PostgreSQL
cp apps/api/.env.example apps/api/.env
pnpm --filter api db:push   # create tables
```

## Grading

```bash
pnpm test
```

Tests are the spec. If all tests pass, you pass. They are red on purpose
until you implement the code marked `NOT_IMPLEMENTED`.
