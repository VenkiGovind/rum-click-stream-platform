# Shared Contracts Decisions

## Decision 1: Use Zod for Runtime Validation

### Context

Telemetry events originate from browsers and must be treated as untrusted input.

### Decision

Use Zod to define runtime validation schemas and infer TypeScript types where practical.

### Consequences

Positive:

- Shared validation between SDK and API.
- Strong type inference.
- Less duplicated validation logic.
- Easier testing.

Tradeoff:

- Adds one runtime dependency to the shared package.

## Decision 2: Use String Literal Constants Instead of TypeScript Enums

### Context

The shared package should be tree-shakeable and JavaScript-friendly.

### Decision

Use `as const` objects and inferred union types instead of TypeScript enums.

### Consequences

Positive:

- Better runtime compatibility.
- Easier JSON/OpenAPI alignment.
- Easier interoperability.

## Decision 3: Keep Shared Package Framework-Neutral

### Context

The shared package will be used by browser SDK, API, and portal code.

### Decision

The shared package must not depend on React, NestJS, Prisma, browser APIs, or Node-only APIs.

### Consequences

Positive:

- Reusable everywhere.
- Low coupling.
- Easier testing.
