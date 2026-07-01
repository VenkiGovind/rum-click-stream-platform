import type { z } from 'zod';

import type {
  HealthResponseSchema,
  IngestEventsRequestSchema,
  IngestEventsResponseSchema,
} from './schemas.js';

export type IngestEventsRequest = z.infer<typeof IngestEventsRequestSchema>;
export type IngestEventsResponse = z.infer<typeof IngestEventsResponseSchema>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
