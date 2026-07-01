Proceed with Milestone 1 implementation only.

Approved scope:
- Create packages/shared
- Add @vbg/shared package.json
- Add TypeScript build setup
- Add telemetry constants
- Add telemetry event type constants and union types
- Add runtime environment constants
- Add web vital constants
- Add Zod schemas
- Add DTO contracts
- Add validator helpers
- Add barrel exports
- Add focused schema tests

Allowed dependency:
- zod

Allowed dev dependencies for packages/shared:
- typescript
- vitest

Do not:
- Modify apps/rum-api
- Modify apps/rum-demo-app
- Modify packages/rum-clickstream-sdk
- Modify packages/utils
- Implement SDK
- Implement API
- Implement Prisma
- Add root build/lint/typecheck scripts yet
- Refactor existing workspace structure

Before coding:
- Move .ai/prompts/current-phase.md to .ai/current-phase.md if that file exists and .ai/current-phase.md is missing.

After coding:
Run:
- pnpm --filter @vbg/shared build
- pnpm --filter @vbg/shared test

Then summarize:
- Files created
- Files modified
- Commands run
- Results
- Any deviations from SHARED_CONTRACTS_SPECIFICATION.md
- Risks or next steps