<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (`pnpm nx build`, `pnpm exec nx test`) - avoids using globally installed CLI
- NEVER guess CLI flags - always check `--help` first when unsure

<!-- nx configuration end-->

## Repository Folder and File Structure

- Preserve the current Nx project roots and `@furva/*` package names:
  - `apps/api` (`@furva/api`) — NestJS 12 backend
  - `apps/web/{admin,customer,merchant,rider}` (`@furva/web-*`) — Next.js 16 web apps
  - `apps/mobile/{customer,merchant,rider}` (`@furva/mobile-*`) — Expo 58 + Expo Router apps
  - `packages/ui/web` (`@furva/ui-web`) — shared web design system (HeroUI v3 + Tailwind v4)
  - `packages/ui/mobile` (`@furva/ui-mobile`) — shared mobile design system (HeroUI Native + Uniwind)
  - `libs/{constants,database,env,types,utils,validation}` (`@furva/*`) — shared internal libraries
  - `tools/e2e/web-{admin,customer,merchant,rider}-e2e` — Playwright E2E projects sharing `tools/e2e/shared-config.mts`
- Keep each API feature inside `apps/api/src/<feature>/`. Its module owns its controllers and injectable providers. Do not create API-wide `controllers/`, `services/`, `repositories/`, or `dto/` folders.
- Controllers own HTTP routing, Nest decorators, request parsing/validation, and response mapping. Put use-case orchestration and database operations in injectable feature services. Keep Drizzle schemas/client in `libs/database` and migrations/seeds in the root `database/` folder.
- Put shared Zod contracts in `libs/validation` and derive TypeScript types from those schemas. Keep genuinely feature-private schemas in the feature. Put shared public types in `libs/types`.
- The root Vitest configuration discovers `tests/**/*.spec.ts`. Keep unit tests in `tests/unit/` and API service/endpoint tests in `tests/api/`. Keep browser E2E tests in `tools/e2e/<app>-e2e/src/`.
- Never treat `dist/`, `.next/`, `.expo/`, or `node_modules/` as source. Keep `tsconfig` project references synced with `pnpm sync` (`pnpm sync:check` in CI).

## Engineering Quality, Research, and Dependencies

- Before changing code, inspect the relevant implementation, callers, tests, configuration, and current worktree. Follow established repository patterns and preserve unrelated user changes.
- For unfamiliar or version-sensitive behavior, check current official documentation, release notes, and package metadata before implementation.
- Prefer existing workspace capabilities and platform APIs over adding dependencies. Before adding a third-party package, verify its exact package name, license, maintenance, supported runtime versions, and bundle/runtime cost.
- Use `pnpm` exclusively. Add dependencies to the narrowest owning workspace package (not the root `package.json`), and use `catalog:` in `pnpm-workspace.yaml` for shared core packages. Keep `pnpm-lock.yaml` updated.
- Keep changes focused and type-safe. Validate untrusted input at boundaries, avoid broad catches, silent fallbacks, unsafe casts (`any`), and logging secrets or personal data.
- For behavior changes, add focused tests for the changed behavior and edge cases. Run the narrowest relevant Nx checks (`pnpm lint`, `pnpm typecheck`, `pnpm build:api`, `pnpm build:web`, `pnpm sync:check`), and report any checks that could not be run and why.
- For security-sensitive code, enforce authorization on the server, least privilege, safe secret handling, and parameterized database operations. Never invent cryptography or authentication primitives.

## UI/UX, Icons, and Accessibility

- **Hugeicons ONLY**: Use Hugeicons exclusively across the entire monorepo.
  - On **web**, use `@hugeicons/react` and `@hugeicons/core-free-icons`.
  - On **mobile**, use `@hugeicons/react-native` and `@hugeicons/core-free-icons`.
  - Do NOT install or use any other icon library (no Lucide, Heroicons, `@expo/vector-icons`, FontAwesome, etc.) and do NOT use emoji or text glyphs as UI icons.
  - Decorative icons must be hidden from assistive technology (`aria-hidden="true"` on web); icon-only controls must have a clear accessible name (`aria-label`).
- Use the existing component and token systems:
  - **Web**: HeroUI v3 (`@heroui/react`, `@heroui/styles`) and shared tokens from `@furva/ui-web`.
  - **Mobile**: HeroUI Native (`heroui-native`) + Uniwind and shared tokens from `@furva/ui-mobile`. React Native primitives are for layout, scrolling, platform media, and navigation integration only.
- Avoid per-screen hard-coded colors, arbitrary spacing, and one-off components when an existing shared component in `@furva/ui-web` or `@furva/ui-mobile` fits.
- Design for the product and its actual content, not generic template dashboards. Avoid gratuitous gradients, glassmorphism, neon glows, decorative blobs, excessive nested cards, or meaningless motion.
- Meet WCAG 2.2 AA intent: semantic controls and headings, keyboard operation, visible focus, meaningful labels and instructions, field-level errors, screen-reader names/states, and sufficient contrast (4.5:1 body text, 3:1 large text and non-text controls).
- Make layouts responsive without horizontal overflow or obscured content. Provide clear loading, empty, error, success, and disabled states. Respect reduced motion and user text-size preferences.
- Keep web controls comfortably usable by touch (prefer at least 44x44 CSS px where practical); follow native minimums of 44pt on iOS and 48dp on Android.
- Verify UI changes at narrow and wide viewports, keyboard/focus states, and light/dark themes. Do not claim visual verification that was not performed.
