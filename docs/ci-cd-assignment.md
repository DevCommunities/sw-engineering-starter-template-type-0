# Advanced Assignment: Production CI/CD

This extends the TODO assignment. The `docker-compose.yml` in this repo is a
dev setup only — it is nowhere near a production deployment. Your job is to
deploy the app to a real VM with a real CI/CD pipeline.

## The target

A single low-spec VM:

- Host: `103.117.150.77`
- User: `engineer`
- Auth: SSH private key (provided to you separately — **never** commit it)

The VM is small. It can *run* the app. It cannot *build* it.

## The task

Set up CI/CD so that pushing to `main` automatically deploys the app to the
VM. Anyone should be able to see the latest version live within minutes of a
merge, with **zero manual steps** — no one SSHes in to deploy.

**Hard constraint: you must NOT build the Docker images on the VM.**
Everything else is your choice, but the expected shape is: CI builds and
pushes images to a container registry, the VM pulls and runs them.

## Requirements

1. **Pipeline**: push to `main` triggers build → push → deploy. Fully automatic.
2. **Registry**: images live in a container registry, not on the VM.
3. **Secrets**: the SSH private key and all credentials live in CI/CD secret
   storage. A leaked secret is an automatic fail.
4. **Database**: Postgres runs on the VM with a persistent volume. Schema
   changes must be applied automatically as part of deploy.
5. **Health check**: after each deploy, the pipeline verifies
   `GET http://103.117.150.77:<port>/todos` returns `200`. A red pipeline
   means a broken deploy.
6. **Port discipline**: the app must be reachable without SSH tunneling.
7. **Docs**: your repo must contain a short `DEPLOYMENT.md` — architecture
   diagram (even ASCII), what runs where, how a deploy flows, how you would
   roll back a bad release.

## Acceptance criteria

Grading is done by pushing a commit to `main` and watching:

- [ ] Pipeline starts on its own, builds and pushes images (not on the VM)
- [ ] VM is running the new version within ~10 minutes, no human action
- [ ] `GET /todos` returns `200` with the new behavior
- [ ] `docker ps` (or equivalent) on the VM shows images pulled from a registry
- [ ] No secrets anywhere in the repo or pipeline logs
- [ ] Data survives a redeploy (create a todo, deploy again, todo still there)

## Hints (not instructions)

- GitHub Actions + GHCR is free for public repos and is enough to pass.
- The VM has Docker. That may be all it has — plan accordingly.
- `POST /todos` requires `Content-Type: application/json` — use it to prove
  the deployed API is really yours.
- Think about what happens on the 3rd, 10th, and 50th deploy: old images,
  restarting containers, dangling volumes.

## Warning

This is a **shared VM**. Other students deploy to the same machine. Do not
touch containers, ports, or files that are not yours. Use your assigned
port range. Breaking the host for everyone is an automatic fail.
