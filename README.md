# Real Agri Solutions Web (`realagriproducts-web`)

Next.js 15 (App Router + TypeScript + Tailwind CSS) frontend for the Real Agri Solutions 100% B2B wholesale agro-inputs catalog (`/`) covering 5 product lines (Bio-Fertilizers, Bio-Pesticides, Pesticides, PGR, and Water-Soluble Fertilizers) and protected operations console (`/admin`).

## Local Development
```bash
npm install
BACKEND_INTERNAL_URL=http://127.0.0.1:8080 npm run dev
```
Next.js rewrites `/api/:path*` and `/uploads/:path*` to `BACKEND_INTERNAL_URL` so HTTP-only admin cookies and uploaded product photos work seamlessly on the same origin.

## Quality Checks
```bash
npm run lint
npm run typecheck
npm run build
```

## Production
Deployed via `realagriproducts-backend/deploy/docker-compose.yml` alongside Spring Boot, MySQL 8, and Caddy.
