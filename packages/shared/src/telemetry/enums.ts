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
  (typeof TelemetryEventTypes)[keyof typeof TelemetryEventTypes];

export const RuntimeEnvironments = {
  Local: 'local',
  Development: 'development',
  Test: 'test',
  Staging: 'staging',
  Production: 'production',
} as const;

export type RuntimeEnvironment =
  (typeof RuntimeEnvironments)[keyof typeof RuntimeEnvironments];

export const WebVitalNames = {
  CLS: 'CLS',
  FCP: 'FCP',
  FID: 'FID',
  INP: 'INP',
  LCP: 'LCP',
  TTFB: 'TTFB',
} as const;

export type WebVitalName = (typeof WebVitalNames)[keyof typeof WebVitalNames];

export const WebVitalRatings = {
  Good: 'good',
  NeedsImprovement: 'needs-improvement',
  Poor: 'poor',
} as const;

export type WebVitalRating =
  (typeof WebVitalRatings)[keyof typeof WebVitalRatings];
