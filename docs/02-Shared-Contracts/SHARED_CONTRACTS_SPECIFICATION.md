# Milestone 1: Shared Contracts Specification

## Purpose

The `packages/shared` package is the contract foundation for the VBG Observability Platform.

It defines the telemetry event model, DTOs, constants, enums, validation schemas, and shared utility types used by:

- Browser SDK
- NestJS Ingestion API
- React portal/demo app
- Future analytics services

No SDK, API, Prisma, or UI implementation belongs in this package.

## Package Name

```text
@vbg/shared
```

## Package Location

```text
packages/shared
```

## Design Principles

- TypeScript-first
- Domain-oriented structure
- Runtime validation using Zod
- No browser-only logic
- No server-only logic
- No Prisma dependency
- No React dependency
- No NestJS dependency
- Stable public exports through barrel files
- No deep imports from consumers

## Required Folder Structure

```text
packages/shared
├── package.json
├── tsconfig.json
├── src
│   ├── index.ts
│   ├── common
│   │   ├── index.ts
│   │   ├── errors.ts
│   │   ├── primitives.ts
│   │   └── validation.ts
│   └── telemetry
│       ├── index.ts
│       ├── constants.ts
│       ├── dto.ts
│       ├── enums.ts
│       ├── event-envelope.ts
│       ├── payloads.ts
│       ├── schemas.ts
│       └── validators.ts
└── tests
    └── telemetry.schemas.test.ts
```

If the repo already uses a different test folder convention, preserve the existing convention.

## Public Export Rule

Consumers should import only from:

```ts
import { TelemetryEventEnvelope } from '@vbg/shared';
```

Avoid this:

```ts
import { TelemetryEventEnvelope } from '@vbg/shared/src/telemetry/event-envelope';
```

## Dependencies

Allowed runtime dependency:

```text
zod
```

Allowed dev dependencies only if not already available in the monorepo:

```text
typescript
vitest
```

Do not add unnecessary dependencies.

## Constants

Create:

```ts
export const CURRENT_SCHEMA_VERSION = '1.0.0';

export const DEFAULT_BATCH_SIZE = 10;
export const MAX_BATCH_SIZE = 100;
export const DEFAULT_FLUSH_INTERVAL_MS = 5000;
export const MAX_EVENT_PAYLOAD_BYTES = 64_000;
```

## Enums

Use string literal union types or `as const` objects. Prefer tree-shakeable constants over TypeScript enums.

Required event types:

```ts
export const TelemetryEventTypes = {
  SessionStart: 'session_start',
  SessionEnd: 'session_end',
  PageView: 'page_view',
  Click: 'click',
  Custom: 'custom',
  WebVital: 'web_vital',
  JavaScriptError: 'javascript_error',
  UnhandledPromiseRejection: 'unhandled_promise_rejection',
  NetworkRequest: 'network_request',
  ResourceTiming: 'resource_timing',
  VisibilityChange: 'visibility_change',
} as const;

export type TelemetryEventType =
  typeof TelemetryEventTypes[keyof typeof TelemetryEventTypes];
```

Required environment values:

```ts
export const RuntimeEnvironments = {
  Local: 'local',
  Development: 'development',
  Test: 'test',
  Staging: 'staging',
  Production: 'production',
} as const;
```

Required web vital names:

```ts
export const WebVitalNames = {
  CLS: 'CLS',
  FCP: 'FCP',
  FID: 'FID',
  INP: 'INP',
  LCP: 'LCP',
  TTFB: 'TTFB',
} as const;
```

Required web vital ratings:

```ts
export const WebVitalRatings = {
  Good: 'good',
  NeedsImprovement: 'needs-improvement',
  Poor: 'poor',
} as const;
```

## Event Envelope

Define:

```ts
export type TelemetryEventEnvelope = {
  schemaVersion: string;
  eventId: string;
  eventType: TelemetryEventType;
  timestamp: string;
  appId: string;
  environment: RuntimeEnvironment;
  sessionId: string;
  anonymousUserId?: string;
  pageUrl?: string;
  referrer?: string;
  userAgent?: string;
  sdkVersion?: string;
  metadata?: Record<string, unknown>;
  payload: TelemetryPayload;
};
```

## Payload Types

Define discriminated payload types where practical.

### Session Payload

```ts
export type SessionPayload = {
  reason?: 'new_session' | 'timeout' | 'manual' | 'page_unload';
};
```

### Page View Payload

```ts
export type PageViewPayload = {
  title?: string;
  path: string;
  query?: string;
  hash?: string;
};
```

### Click Payload

```ts
export type ClickPayload = {
  elementName?: string;
  tagName?: string;
  role?: string;
  text?: string;
  x?: number;
  y?: number;
};
```

No input values should be represented here by default.

### Custom Event Payload

```ts
export type CustomEventPayload = {
  name: string;
  properties?: Record<string, unknown>;
};
```

### Web Vital Payload

```ts
export type WebVitalPayload = {
  name: WebVitalName;
  value: number;
  rating?: WebVitalRating;
};
```

### JavaScript Error Payload

```ts
export type JavaScriptErrorPayload = {
  message: string;
  name?: string;
  stack?: string;
  source?: string;
  line?: number;
  column?: number;
};
```

### Network Request Payload

```ts
export type NetworkRequestPayload = {
  method?: string;
  url?: string;
  status?: number;
  durationMs?: number;
  success: boolean;
};
```

### Resource Timing Payload

```ts
export type ResourceTimingPayload = {
  name: string;
  initiatorType?: string;
  durationMs?: number;
  transferSize?: number;
  encodedBodySize?: number;
  decodedBodySize?: number;
};
```

### Visibility Change Payload

```ts
export type VisibilityChangePayload = {
  state: 'visible' | 'hidden';
};
```

## DTOs

### Ingest Events Request

```ts
export type IngestEventsRequest = {
  events: TelemetryEventEnvelope[];
};
```

### Ingest Events Response

```ts
export type IngestEventsResponse = {
  accepted: number;
  rejected: number;
  requestId: string;
};
```

### Health Response

```ts
export type HealthResponse = {
  status: 'ok';
  timestamp: string;
};
```

## Zod Schemas

Create runtime schemas for:

- Telemetry event type
- Runtime environment
- Web vital name
- Web vital rating
- Every payload type
- Telemetry envelope
- Ingest events request
- Ingest events response
- Health response

Types should be inferred from Zod schemas where practical.

Example pattern:

```ts
export const PageViewPayloadSchema = z.object({
  title: z.string().optional(),
  path: z.string().min(1),
  query: z.string().optional(),
  hash: z.string().optional(),
});

export type PageViewPayload = z.infer<typeof PageViewPayloadSchema>;
```

## Validators

Create helper functions:

```ts
export function validateTelemetryEvent(input: unknown): TelemetryEventEnvelope;

export function validateIngestEventsRequest(input: unknown): IngestEventsRequest;

export function isTelemetryEvent(input: unknown): input is TelemetryEventEnvelope;
```

Use Zod internally.

## Testing Expectations

At minimum, tests should verify:

- Valid page view event passes validation.
- Missing required envelope fields fail validation.
- Invalid event type fails validation.
- Batch with more than `MAX_BATCH_SIZE` fails validation.
- Valid ingest response passes validation.

## Acceptance Criteria

Milestone 1 is complete when:

- `packages/shared` exists.
- `@vbg/shared` package builds.
- Public types are exported from `src/index.ts`.
- Zod schemas are exported.
- Validator helpers are exported.
- Tests pass if test setup exists.
- No SDK code is implemented.
- No API code is implemented.
- No Prisma schema is implemented.
