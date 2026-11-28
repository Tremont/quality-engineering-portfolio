# Quality Engineering Portfolio

Portfolio site for djuan.dev (Next.js App Router, TypeScript, Tailwind, Docker). See [docs/roadmap.md](docs/roadmap.md) and [ADR 0001](docs/adr/0001-ingress-cloudflare-tunnel.md).

## Scripts

- `npm run dev`: start dev server
- `npm run lint` / `npm run typecheck` / `npm run format:check`
- `npm run build`
- `npm run test:e2e`: Playwright smoke + axe (run `npx playwright install chromium` once)

## Docker

`docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build` serves on http://localhost:3000.

## Resume

Place the resume PDF at `public/resume.pdf`. The Resume page enables the download button only when that file exists at build time; otherwise it shows "Resume available on request".

## Workflow

`feature/*` -> `develop` -> `main`. CI validates PRs and pushes to `develop`/`main`. `deploy.yml` runs only on `main` on a self-hosted runner labeled `nas-prod` (requires NAS runner setup).
