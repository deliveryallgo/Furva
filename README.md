# Furva Monorepo

Clean Nx + pnpm workspace mirroring the multi-app architecture:

- **API**: `apps/api` (`@furva/api`) — NestJS 12 minimal shell
- **Web**: `apps/web/{admin,customer,merchant,rider}` — Next.js 16 + HeroUI v3 (`@furva/ui-web`)
- **Mobile**: `apps/mobile/{customer,merchant,rider}` — Expo 58 + Expo Router + HeroUI Native (`@furva/ui-mobile`)
- **UI Packages**: `packages/ui/{web,mobile}`
- **Shared Libs**: `libs/*` (13 empty typed workspace packages) + `packages/notifications`
- **E2E**: `tools/e2e/web-{admin,customer,merchant,rider}-e2e`

## Quick Start

```bash
pnpm install
pnpm dev:web:admin      # http://localhost:3100
pnpm dev:web:customer   # http://localhost:3101
pnpm dev:web:merchant   # http://localhost:3102
pnpm dev:web:rider     # http://localhost:3103
pnpm dev:api            # http://localhost:3000/health
pnpm dev:mobile:customer
pnpm check              # format:check + sync:check + lint + typecheck
```
