---
name: portfolio-docker-dev
description: >-
  Run, verify, and build the Next.js portfolio inside Docker without installing
  Node.js locally. Use when installing npm packages, running typecheck/lint/builds,
  exporting the GitHub Pages static bundle, or starting/stopping the local preview server.
---

# Portfolio Docker Dev & Verification Workflow

All Node.js commands for this repository run inside the `node:22-alpine` Docker container defined in `Dockerfile` and `docker-compose.yml`. Never install Node.js locally in WSL.

## Prerequisites
- Docker Desktop running with WSL 2 integration enabled for this distro.
- On WSL2, `docker` / `docker compose` commands require running outside the default command sandbox.

## 1. Build Image & Update Dependencies
When `package.json` changes, rebuild the dev image and sync `package-lock.json` back to the host working tree:

```bash
docker compose build
docker compose run --rm portfolio npm install --package-lock-only
```

## 2. Full Verification Suite (Run Tests First, Before Running/Committing)
Always run the test suite first, and run `build` before `typecheck` on clean checkouts so `.next/types` is generated:

```bash
docker compose run --rm portfolio sh -c "npm test && npm run build && npm run typecheck && npm run lint && npm run build:gh-pages"
```

Verify:
- `npm test` passes all unit (`tests/unit/`) and integration (`tests/integration/`) tests first.
- `npm run build` exits 0 (Vercel / standard Next.js target).
- `npm run typecheck` (`tsc --noEmit`) and `npm run lint` (`eslint .`) exit 0.
- `npm run build:gh-pages` outputs `out/index.html` and `out/assets/avatar-*.png`.
- `git status` shows no tracked `.next/`, `out/`, or `*.tsbuildinfo` files.

## 3. Live Preview & Figma Capture Mode
- Start detached preview server on `http://127.0.0.1:3000/`:
  ```bash
  docker compose up -d
  ```
- Capture URLs for `html.to.design` Figma sync:
  - `http://127.0.0.1:3000/?capture=1`
  - `http://127.0.0.1:3000/?capture=1&modal=0`
- Always stop the container when done unless the user asks to leave it running:
  ```bash
  docker compose down
  ```
