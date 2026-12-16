/**
 * Public model and parameter types.
 *
 * Models keep the API's wire names (snake_case) so what you read here is what
 * the API documents. They are aliases of the types generated from
 * spec/openapi.json, so they stay in step with the spec.
 */
import type { components, operations } from './generated/openapi.js';

type Schemas = components['schemas'];
type Query<Op extends keyof operations> = NonNullable<operations[Op]['parameters']['query']>;

// ---------------------------------------------------------------------------
// Calls
// ---------------------------------------------------------------------------

/** A call placed or received in the last 24 hours. Older calls are call records ({@link Cdr}). */
export type Call = Schemas['Call'];
export type CallCreateParams = Schemas['CallCreateRequest'];
export type CallListParams = Query<'calls.list'>;
/** Returned by `calls.transfer` only when a smart transfer (one with a `summary`) started. */
export type Transfer = Schemas['Transfer'];
export type CallTransferParams = Schemas['TransferRequest'];
export type CallRecordStartParams = Schemas['RecordStartRequest'];
export type CallPlayParams = Schemas['PlayRequest'];
export type CallSpeakParams = Schemas['SpeakRequest'];
export type CallSendDtmfParams = Schemas['DtmfRequest'];

// ---------------------------------------------------------------------------
// Numbers
// ---------------------------------------------------------------------------

/**
 * A phone number. Search results use the same shape without ownership fields.
 * (Named `PhoneNumber` so it does not shadow the global `Number`.)
 */
export type PhoneNumber = Schemas['Number'];
export type NumberSearchParams = Query<'numbers.search'>;
export type NumberListParams = Query<'numbers.list'>;
export type NumberBuyParams = Schemas['NumberBuyRequest'];
export type NumberAssignApplicationParams = Schemas['NumberAssignApplicationRequest'];

// ---------------------------------------------------------------------------
// Applications
// ---------------------------------------------------------------------------

/**
 * A voice application.
 *
 * Note: `account_id` here is the owning tenant's UUID, not an Auth ID (unlike
 * `account_id` on calls, numbers, call records and recordings).
 */
export type Application = Schemas['Application'];
export type ApplicationListParams = Query<'applications.list'>;
export type ApplicationCreateParams = Schemas['ApplicationCreateRequest'];
export type ApplicationUpdateParams = Schemas['ApplicationUpdateRequest'];

// ---------------------------------------------------------------------------
// AI
// ---------------------------------------------------------------------------

export type AiProviderName = Schemas['AiProviderList']['providers'][number];

/**
 * A connected AI provider.
 *
 * Sensitive: `settings` can hold provider webhook secrets and `webhook_url`
 * carries a secret `?s=` query parameter. Do not log these objects.
 */
export type AiIntegration = Schemas['AiIntegration'];
export type AiIntegrationCreateParams = Schemas['AiIntegrationCreateRequest'];
export type AiIntegrationUpdateParams = Schemas['AiIntegrationUpdateRequest'];

export type AiBinding = Schemas['AiBinding'];
export type AiBindingCreateParams = Schemas['AiBindingCreateRequest'];
export type AiBindingUpdateParams = Schemas['AiBindingUpdateRequest'];

/** Result of `aiIntegrations.bindings.delete`. */
export interface AiBindingDeleteResult {
  /** Always true: the binding is gone on TryVox. */
  deleted: true;
  /**
   * True when TryVox unbound the number but could not remove it at the
   * provider. Remove it in the provider's dashboard, or the number may not be
   * bindable again.
   */
  orphaned: boolean;
  /** The API's explanation when `orphaned` is true. */
  warning?: string;
}

/**
 * An AI call, as returned by `aiCalls.create` and `aiCalls.get`.
 *
 * Note: the length is `duration` here but `duration_seconds` on
 * {@link AiCallListItem}.
 */
export type AiCall = Schemas['AiCall'];
export type AiCallCreateParams = Schemas['AiCallCreateRequest'];
export type AiCallListParams = Query<'aiCalls.list'>;
/** One AI call in a list. Note `duration_seconds` here versus `duration` on {@link AiCall}. */
export type AiCallListItem = Schemas['AiCallListItem'];

// ---------------------------------------------------------------------------
// Call records and recordings
// ---------------------------------------------------------------------------

/** A finished call, as listed. */
export type Cdr = Schemas['Cdr'];
export type CdrListParams = Query<'cdrs.list'>;
/**
 * `cdrs.get` result: the record (`cdr`) plus the media streams that ran on
 * the call (`stream_cdrs`).
 *
 * `cdr.recording_url` is a path that already starts with `/v1`; turn it into
 * a full URL with `client.cdrs.recordingUrl(detail.cdr)`.
 */
export type CdrDetail = Schemas['CdrDetail'];
export type CdrDetailRecord = Schemas['CdrDetailRecord'];
export type CdrMedia = Schemas['CdrMedia'];
export type CdrTransfer = Schemas['CdrTransfer'];
export type StreamCdr = Schemas['StreamCdr'];

export type Recording = Schemas['Recording'];
export type RecordingListParams = Query<'recordings.list'>;

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------

export type TransferSettings = Schemas['TransferSettings'];
export type TransferSettingsUpdateParams = Schemas['TransferSettingsUpdateRequest'];

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export type PaginationMeta = Schemas['PaginationMeta'];
export type InventoryMeta = Schemas['InventoryMeta'];
export type ErrorBody = Schemas['Error'];

// Webhook payloads, on the wire.
export type CallStatusWebhookPayload = Schemas['CallStatusWebhook'];
export type CallEndedWebhookPayload = Schemas['CallEndedEvent'];
export type RecordingCompletedWebhookPayload = Schemas['RecordingCompletedEvent'];

export type { components, operations };
