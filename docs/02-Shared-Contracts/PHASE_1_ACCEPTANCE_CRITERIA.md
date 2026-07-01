# Phase 1 Acceptance Criteria

## Functional

- Shared telemetry event contracts are implemented.
- Shared DTOs are implemented.
- Shared constants are implemented.
- Zod validation schemas are implemented.
- Validator helper functions are implemented.
- Package exports are clean and stable.

## Non-Functional

- Strict TypeScript.
- No `any`.
- No framework dependencies.
- No SDK/API/DB implementation.
- Package builds successfully.
- Tests validate core schemas.

## Validation Commands

Run whichever commands exist in the repo:

```bash
pnpm --filter @vbg/shared build
pnpm --filter @vbg/shared test
pnpm typecheck
pnpm lint
pnpm build
pnpm test
```

If commands do not exist yet, Codex must document that clearly.
