# Advanced Assignment: Production CI/CD

This extends the TODO assignment. The `docker-compose.yml` in this repo is a
dev setup only — it is nowhere near a production deployment. Your job is to
deploy the app to a real VM with a real CI/CD pipeline.

## The target

You get **your own VM** — no one else deploys to it. Wrecking it is your
problem; break it and you fix it.

- Host: `103.117.150.77`
- User: `engineer`
- Specs: **1 CPU core, 2 GB RAM** — you must set up a **4 GB swap file** on
  this VM as part of the task. Without it, this deployment will not fit in
  memory and the task cannot be completed at all.
- Auth: SSH private key (provided to you separately — **never** commit it)

The VM is small. It can *run* the app. It cannot *build* it.

## How the app must be served

The whole app is served on **port 80**, behind **Traefik** as the reverse
proxy (Traefik is mandatory). Traefik routes:

| Path    | Routed to    |
| ------- | ------------ |
| `/`     | the web app  |
| `/api`  | the API      |

So from the outside, the app lives at:

- `http://103.117.150.77/` — the TODO UI
- `http://103.117.150.77/api/todos` — the API

Nothing else may be exposed on port 80. The API and web containers may
talk to each other however you like internally.

## The task

Work in **your own copy of the starter repo** (fork or clone — the pipeline
lives there as `.github/workflows/`). Set up CI/CD so that pushing to `main`
automatically deploys the app to the VM. Anyone should be able to see the
latest version live within minutes of a merge, with **zero manual steps** —
no one SSHes in to deploy.

**Hard constraint: you must NOT build the Docker images on the VM.**
Everything else is your choice, but the expected shape is: CI builds and
pushes images to a container registry, the VM pulls and runs them.

## Requirements

1. **CI/CD tool: GitHub Actions. Mandatory.** No other CI platform.
2. **Pipeline**: push to `main` triggers build → push → deploy. Fully automatic.
3. **Compose file**: the VM must run the stack via a file named exactly
   `docker-compose.prod.yml`. No ad-hoc `docker run` commands in the deploy
   step — everything (Traefik, API, web, Postgres) is declared in that file.
4. **Registry**: images must live in a container registry, not on the VM.
   GHCR is recommended (free for public repos), but any registry is
   acceptable — public Docker Hub is fine too.
5. **Secrets**: the SSH private key and all credentials live in GitHub
   Actions secrets. A leaked secret is an automatic fail.
6. **Database**: Postgres runs on the VM as a container, with a persistent
   volume. Your data must survive redeploys.
7. **Migrations**: deploys apply Prisma schema changes automatically. The
   deploy step runs the migration every time — if a commit changes
   `schema.prisma`, the new schema reaches the database with no manual
   `db push` over SSH. Prove it: add a column, push, show the deployed
   app uses it.
8. **Swap**: the 4 GB swap file must exist and be active
   (`free -h` on the VM must show it).
9. **Health check**: after each deploy, the pipeline verifies
   `GET http://103.117.150.77/api/todos` returns `200` and
   `GET http://103.117.150.77/` returns the web page. A red pipeline
   means a broken deploy.
10. **Port 80 only**: everything is reachable through Traefik on port 80 —
   no other app ports exposed to the outside.

## Acceptance criteria

Grading is done by pushing a commit to `main` and watching:

- [ ] Pipeline starts on its own, builds and pushes images (not on the VM)
- [ ] A 4 GB swap file exists and is active on the VM
- [ ] VM is running the new version within ~10 minutes, no human action
- [ ] `GET http://103.117.150.77/api/todos` returns `200` and `/` serves the UI
- [ ] Traefik is the entrypoint on port 80; no app ports exposed directly
- [ ] A `schema.prisma` change ships and is applied automatically on deploy
- [ ] `docker ps` (or equivalent) on the VM shows images pulled from a registry
- [ ] No secrets anywhere in the repo or pipeline logs
- [ ] Data survives a redeploy (create a todo, deploy again, todo still there)
