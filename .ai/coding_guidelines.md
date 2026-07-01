# Coding Guidelines

This file defines practical coding rules for this repository.

Use it as direct context for Codex, Cline, Continue, or any AI coding assistant.

## General Rules

- Use TypeScript for all application and package code.
- Use pnpm for package management.
- Keep changes small and focused.
- Follow the existing folder structure.
- Prefer readability over cleverness.
- Avoid unrelated refactoring.
- Do not add dependencies without explaining why.
- Do not use `any` unless there is a clear reason.
- Prefer `unknown` with validation or narrowing.
- Keep public APIs stable and documented.
- Add tests for meaningful behavior.
- Run validation commands before finalizing.

## Monorepo Rules

- Respect workspace package boundaries.
- Keep shared types in `packages/shared` when used by multiple packages.
- Keep browser SDK code independent from React.
- Keep backend-only code out of shared browser packages.
- Avoid circular package dependencies.
- Use workspace references where appropriate.

## TypeScript Rules

Prefer:

```ts
type Result = {
  success: boolean;
  message?: string;
};
```

Avoid:

```ts
const result: any = {};
```

Use `unknown` for external input:

```ts
function handlePayload(payload: unknown) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid payload');
  }
}
```

## Naming Conventions

- Use PascalCase for classes, React components, and types.
- Use camelCase for variables and functions.
- Use UPPER_SNAKE_CASE for constants only when truly constant and global.
- Use kebab-case for file names unless the framework convention differs.
- Use clear domain names such as `TelemetryEvent`, `RumClient`, `EventQueue`, and `IngestionService`.

## SDK Guidelines

The SDK must be safe for browser applications.

### SDK Must

- Be framework-agnostic.
- Be written in TypeScript.
- Provide a clear public API.
- Use safe defaults.
- Queue events before sending.
- Batch network requests.
- Fail silently or safely when configured.
- Avoid blocking the main thread.
- Avoid collecting sensitive data by default.
- Support debug logging through a config option.

### SDK Must Not

- Depend on React.
- Store secrets.
- Crash the host app.
- Collect passwords, tokens, or sensitive form values.
- Send excessive network requests.
- Introduce large dependencies without justification.

## API Guidelines

The API must be secure and validated.

### API Must

- Use NestJS modules, controllers, services, and DTOs.
- Validate request bodies.
- Keep controllers thin.
- Keep business logic in services.
- Use Prisma for database access.
- Return safe error responses.
- Log server-side errors.
- Add health checks.

### API Must Not

- Trust browser input.
- Expose internal stack traces.
- Persist unvalidated payloads.
- Expose Prisma models directly as public API contracts.
- Mix controller and persistence logic.

## Prisma Guidelines

- Use migrations for schema changes.
- Add indexes for common queries.
- Use `Json` fields carefully for flexible event payloads.
- Keep high-cardinality event data queryable through selected indexed columns.
- Store raw event payloads only when needed.
- Avoid schema changes without explaining data impact.

Recommended initial indexes:

```prisma
@@index([appId, timestamp])
@@index([sessionId, timestamp])
@@index([eventType, timestamp])
```

## React Demo Guidelines

The demo app should prove SDK behavior, not duplicate SDK logic.

- Initialize the SDK in a dedicated file.
- Keep SDK configuration in environment variables.
- Use MUI components where appropriate.
- Add simple buttons and flows to generate telemetry.
- Display debug status only for demo purposes.
- Keep production SDK logic inside the SDK package.

## Error Handling

- SDK should not throw unhandled errors into the host app.
- API should use appropriate HTTP status codes.
- Log useful details server-side.
- Return safe, minimal error messages to clients.
- Preserve error causes where useful internally.

## Security and Privacy Rules

Never collect by default:

- Passwords
- Tokens
- Cookies
- Credit card data
- Social security numbers
- Health information
- Full form input values
- Hidden field values

Prefer explicit tracking:

```ts
rum.trackClick('checkout-button');
```

instead of automatic sensitive DOM scraping.

## Testing Guidelines

Add tests for:

- SDK event creation
- Queue behavior
- Flush behavior
- API DTO validation
- API ingestion service
- Prisma persistence logic where practical

Testing should focus on behavior, not implementation details.

## Validation Commands

Run relevant commands before final response:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

If a command does not exist, say so clearly.

## AI Agent Completion Summary

Every AI coding task should end with:

```text
Summary:
- What changed
- Files modified
- Validation commands run
- Test results
- Known risks
- Recommended next steps
```

## Recommended Codex System Prompt

Use this when starting a Codex coding task:

```text
You are working on a production-grade TypeScript pnpm monorepo for a RUM and clickstream SaaS platform.

Follow README.md, CONTRIBUTING.md, ARCHITECTURE.md, and CODING_GUIDELINES.md.

Rules:
- Inspect the repository before editing.
- Work one phase at a time.
- Keep changes small and focused.
- Use TypeScript.
- Use pnpm.
- Do not add dependencies without justification.
- Do not make unrelated refactors.
- Do not collect sensitive data by default.
- Run relevant validation commands.
- Summarize changed files, validation results, risks, and next steps.
```
