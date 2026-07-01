import type { z } from 'zod';

import type {
  ClickPayloadSchema,
  CustomEventPayloadSchema,
  JavaScriptErrorPayloadSchema,
  NetworkRequestPayloadSchema,
  PageViewPayloadSchema,
  ResourceTimingPayloadSchema,
  SessionPayloadSchema,
  TelemetryPayloadSchema,
  VisibilityChangePayloadSchema,
  WebVitalPayloadSchema,
} from './schemas.js';

export type SessionPayload = z.infer<typeof SessionPayloadSchema>;
export type PageViewPayload = z.infer<typeof PageViewPayloadSchema>;
export type ClickPayload = z.infer<typeof ClickPayloadSchema>;
export type CustomEventPayload = z.infer<typeof CustomEventPayloadSchema>;
export type WebVitalPayload = z.infer<typeof WebVitalPayloadSchema>;
export type JavaScriptErrorPayload = z.infer<
  typeof JavaScriptErrorPayloadSchema
>;
export type NetworkRequestPayload = z.infer<typeof NetworkRequestPayloadSchema>;
export type ResourceTimingPayload = z.infer<
  typeof ResourceTimingPayloadSchema
>;
export type VisibilityChangePayload = z.infer<
  typeof VisibilityChangePayloadSchema
>;
export type TelemetryPayload = z.infer<typeof TelemetryPayloadSchema>;
