# TODO Assignment

A monorepo for the TODO CRUD assignment.

- `apps/api` — NestJS + PostgreSQL. **You implement `TodosService` and set up Prisma yourself.**
- `apps/web` — Next.js. **You build the UI.**

## Setup

```bash
pnpm install
docker compose up -d        # start PostgreSQL
cp apps/api/.env.example apps/api/.env
```

## Your tasks

1. **Database layer (apps/api):** install Prisma, write `prisma/schema.prisma`
   with a `Todo` model (`id`, `title`, `completed`, `createdAt`, `updatedAt`),
   generate the client, push the schema, and wire the client into
   `TodosService` (see the comments in that file).
2. **TodosService:** implement `create / findAll / findOne / update / remove`.
3. **Frontend (apps/web):** build the TODO UI against the API.

## Grading

```bash
pnpm test
```

Tests are the spec. If all tests pass, you pass. They are red on purpose
until you implement the code marked `NOT_IMPLEMENTED`.
