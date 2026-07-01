import { z } from 'zod';

import { MAX_BATCH_SIZE } from './constants.js';
import {
  RuntimeEnvironments,
  TelemetryEventTypes,
  WebVitalNames,
  WebVitalRatings,
} from './enums.js';

const nonEmptyStringSchema = z.string().min(1);
const optionalRecordSchema = z.record(z.string(), z.unknown()).optional();

export const TelemetryEventTypeSchema = z.enum(TelemetryEventTypes);
export const RuntimeEnvironmentSchema = z.enum(RuntimeEnvironments);
export const WebVitalNameSchema = z.enum(WebVitalNames);
export const WebVitalRatingSchema = z.enum(WebVitalRatings);

export const SessionPayloadSchema = z.object({
  reason: z.enum(['new_session', 'timeout', 'manual', 'page_unload']).optional(),
});

export const PageViewPayloadSchema = z.object({
  title: z.string().optional(),
  path: nonEmptyStringSchema,
  query: z.string().optional(),
  hash: z.string().optional(),
});

export const ClickPayloadSchema = z.object({
  elementName: z.string().optional(),
  tagName: z.string().optional(),
  role: z.string().optional(),
  text: z.string().optional(),
  x: z.number().finite().optional(),
  y: z.number().finite().optional(),
});

export const CustomEventPayloadSchema = z.object({
  name: nonEmptyStringSchema,
  properties: optionalRecordSchema,
});

export const WebVitalPayloadSchema = z.object({
  name: WebVitalNameSchema,
  value: z.number().finite(),
  rating: WebVitalRatingSchema.optional(),
});

export const JavaScriptErrorPayloadSchema = z.object({
  message: nonEmptyStringSchema,
  name: z.string().optional(),
  stack: z.string().optional(),
  source: z.string().optional(),
  line: z.number().int().nonnegative().optional(),
  column: z.number().int().nonnegative().optional(),
});

export const NetworkRequestPayloadSchema = z.object({
  method: z.string().optional(),
  url: z.string().optional(),
  status: z.number().int().min(100).max(599).optional(),
  durationMs: z.number().finite().nonnegative().optional(),
  success: z.boolean(),
});

export const ResourceTimingPayloadSchema = z.object({
  name: nonEmptyStringSchema,
  initiatorType: z.string().optional(),
  durationMs: z.number().finite().nonnegative().optional(),
  transferSize: z.number().int().nonnegative().optional(),
  encodedBodySize: z.number().int().nonnegative().optional(),
  decodedBodySize: z.number().int().nonnegative().optional(),
});

export const VisibilityChangePayloadSchema = z.object({
  state: z.enum(['visible', 'hidden']),
});

export const TelemetryPayloadSchema = z.union([
  SessionPayloadSchema,
  PageViewPayloadSchema,
  ClickPayloadSchema,
  CustomEventPayloadSchema,
  WebVitalPayloadSchema,
  JavaScriptErrorPayloadSchema,
  NetworkRequestPayloadSchema,
  ResourceTimingPayloadSchema,
  VisibilityChangePayloadSchema,
]);

const TelemetryEventEnvelopeBaseSchema = z.object({
  schemaVersion: nonEmptyStringSchema,
  eventId: nonEmptyStringSchema,
  timestamp: z.string().datetime({ offset: true }),
  appId: nonEmptyStringSchema,
  environment: RuntimeEnvironmentSchema,
  sessionId: nonEmptyStringSchema,
  anonymousUserId: z.string().optional(),
  pageUrl: z.string().optional(),
  referrer: z.string().optional(),
  userAgent: z.string().optional(),
  sdkVersion: z.string().optional(),
  metadata: optionalRecordSchema,
});

export const TelemetryEventEnvelopeSchema = z.discriminatedUnion('eventType', [
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.SessionStart),
    payload: SessionPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.SessionEnd),
    payload: SessionPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.PageView),
    payload: PageViewPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.Click),
    payload: ClickPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.Custom),
    payload: CustomEventPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.WebVital),
    payload: WebVitalPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.JavaScriptError),
    payload: JavaScriptErrorPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.UnhandledPromiseRejection),
    payload: JavaScriptErrorPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.NetworkRequest),
    payload: NetworkRequestPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.ResourceTiming),
    payload: ResourceTimingPayloadSchema,
  }),
  TelemetryEventEnvelopeBaseSchema.extend({
    eventType: z.literal(TelemetryEventTypes.VisibilityChange),
    payload: VisibilityChangePayloadSchema,
  }),
]);

export const IngestEventsRequestSchema = z.object({
  events: z.array(TelemetryEventEnvelopeSchema).min(1).max(MAX_BATCH_SIZE),
});

export const IngestEventsResponseSchema = z.object({
  accepted: z.number().int().nonnegative(),
  rejected: z.number().int().nonnegative(),
  requestId: nonEmptyStringSchema,
});

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  timestamp: z.string().datetime({ offset: true }),
});
