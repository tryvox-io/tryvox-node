import { TryVox } from './client.js';

export default TryVox;
export { TryVox };
export type { ClientOptions } from './client.js';
export { DEFAULT_BASE_URL, DEFAULT_MAX_RETRIES, DEFAULT_TIMEOUT_MS } from './client.js';
export { VERSION } from './version.js';

export type { Logger, RequestOptions } from './core/http.js';
export { BasePage, CursorPage, HasMorePage, Page, PagePromise } from './core/pagination.js';

export {
  APIError,
  AuthenticationError,
  ConflictError,
  ConnectionError,
  InternalServerError,
  NotFoundError,
  PermissionDeniedError,
  RateLimitError,
  TimeoutError,
  TryVoxError,
  ValidationError,
  WebhookVerificationError,
} from './errors.js';
export type { ErrorDetail } from './errors.js';

export {
  VOXML_MAX_INSTRUCTIONS,
  VOXML_VERSION,
  VoxML,
  VoxMLValidationError,
  validateInstruction,
  validateVoxML,
} from './voxml.js';
export type * from './voxml.js';

export { Webhooks, webhooks, DEFAULT_TOLERANCE_SECONDS } from './webhooks/index.js';
export type {
  CallEndedEvent,
  CallEventData,
  CallStatusEvent,
  DialActionEvent,
  RecordingCompletedEvent,
  RecordingCompletedEventData,
  UnknownWebhookEvent,
  WebhookEvent,
  WebhookHeaders,
  WebhookRawBody,
  WebhookVerifyOptions,
} from './webhooks/index.js';

export type * from './types.js';

export type { Calls, CallRecording } from './resources/calls.js';
export type { Numbers } from './resources/numbers.js';
export type { Applications } from './resources/applications.js';
export type { AiBindings, AiCalls, AiIntegrations, AiProviders } from './resources/ai.js';
export type { Cdrs } from './resources/cdrs.js';
export type { Recordings } from './resources/recordings.js';
export type { TransferSettingsResource } from './resources/transfer-settings.js';
