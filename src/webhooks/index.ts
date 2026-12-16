import { TryVoxError, WebhookVerificationError } from '../errors.js';
import type {
  CallEndedWebhookPayload,
  CallStatusWebhookPayload,
  RecordingCompletedWebhookPayload,
} from '../types.js';
import { hmacSha256, timingSafeEqual, toHex } from './hmac.js';

/** The exact bytes of the request body, before any JSON parsing. */
export type WebhookRawBody = string | Uint8Array | ArrayBuffer | ArrayBufferView;

/**
 * Request headers: a Fetch `Headers`, Node's `req.headers`, or any plain
 * object. Names are matched case-insensitively.
 */
export type WebhookHeaders =
  | Headers
  | Record<string, string | string[] | number | undefined | null>
  | Iterable<readonly [string, string]>;

export interface WebhookVerifyOptions {
  /** Maximum age of the signature timestamp, in seconds. Default 300. `Infinity` disables the check. */
  tolerance?: number;
  /** Current time in Unix seconds. Defaults to the system clock; useful in tests. */
  now?: number;
}

export const DEFAULT_TOLERANCE_SECONDS = 300;

export const SIGNATURE_HEADER = 'x-tryvox-signature';
export const TIMESTAMP_HEADER = 'x-tryvox-timestamp';
export const LEGACY_SIGNATURE_HEADER = 'x-webhook-signature';
export const LEGACY_TIMESTAMP_HEADER = 'x-webhook-timestamp';
export const EVENT_HEADER = 'x-tryvox-event';
export const DELIVERY_HEADER = 'x-tryvox-delivery';
export const DELIVERY_ATTEMPT_HEADER = 'x-tryvox-delivery-attempt';
export const REQUEST_ID_HEADER = 'x-tryvox-request-id';

// ---------------------------------------------------------------------------
// Typed events
// ---------------------------------------------------------------------------

/** Fields of the PascalCase call payloads, with idiomatic camelCase names. */
export interface CallEventData {
  /** Ring, Status, Hangup or DialAction (the body's `Event`). */
  event: string;
  callUuid: string;
  /** Same as callUuid; stable across retries, so use it to de-duplicate. */
  requestId?: string;
  timestamp: string;
  from: string;
  to: string;
  direction: 'inbound' | 'outbound' | (string & {});
  /** The account's Auth ID (`AccountId` on the wire). */
  accountId: string;
  status: string;
  trunkId?: string;
  domain?: string;
  allowed?: boolean;
  /** Raw hangup cause, such as NORMAL_CLEARING. */
  reason?: string;
  sipCallId?: string;
  sourceIp?: string;
  startTime?: string;
  endTime?: string;
  duration?: number;
  billsec?: number;
  ringTime?: number;
  cost?: number;
  recordingCost?: number;
  currency?: string;
  mos?: number;
  transferStatus?: 'accepted' | 'declined' | 'no_answer' | 'failed';
  transferredTo?: string;
  transferId?: string;
  jitter?: number;
  packetLoss?: number;
  dialedTo?: string;
  dialedNumbers?: string[];
  dialCallerId?: string;
  dialStatus?: 'connected' | 'not-connected' | 'failed';
  dialFailureReason?: 'caller_id_not_owned' | 'no_owned_caller_id' | 'caller_id_unverified';
  bridgeUuid?: string;
  /** Declared on call.ended but not populated today; use recording.completed. */
  recordingUrl?: string;
  [key: string]: unknown;
}

export interface RecordingCompletedEventData {
  event: 'recording.completed';
  recordingId: string;
  callUuid: string;
  accountId: string;
  source: 'auto' | 'api' | 'voxml' | (string & {});
  format: string;
  contentType: string;
  durationMs: number;
  fileSize: number;
  from: string;
  to: string;
  createdAt: string;
  /** Absolute URL; download it with your API credentials (`client.authHeaders()`). */
  streamUrl: string;
  [key: string]: unknown;
}

interface EventBase {
  /** The `X-TryVox-Event` header value, when sent. */
  eventHeader: string | undefined;
  /** `X-TryVox-Delivery`: stable across retries of a subscription delivery. */
  deliveryId: string | undefined;
  /** `X-TryVox-Delivery-Attempt`: 1 for the first attempt. */
  deliveryAttempt: number | undefined;
}

/** ring_url, status_callback_url and hangup_url requests. */
export interface CallStatusEvent extends EventBase {
  type: 'call.ringing' | 'call.answered' | 'call.hangup';
  data: CallEventData;
  raw: CallStatusWebhookPayload;
}

/** A Dial's action_url request (body `Event` is DialAction). */
export interface DialActionEvent extends EventBase {
  type: 'dial.action';
  data: CallEventData;
  raw: CallStatusWebhookPayload;
}

/**
 * A call.ended subscription delivery. The body says `"Event": "Hangup"`; the
 * event name comes from the `X-TryVox-Event` header.
 */
export interface CallEndedEvent extends EventBase {
  type: 'call.ended';
  data: CallEventData;
  raw: CallEndedWebhookPayload;
}

/** A recording.completed subscription delivery or Start recording callback. snake_case on the wire. */
export interface RecordingCompletedEvent extends EventBase {
  type: 'recording.completed';
  data: RecordingCompletedEventData;
  raw: RecordingCompletedWebhookPayload;
}

/** Anything this SDK version does not recognise. */
export interface UnknownWebhookEvent extends EventBase {
  type: 'unknown';
  data: Record<string, unknown>;
  raw: unknown;
}

export type WebhookEvent =
  | CallStatusEvent
  | DialActionEvent
  | CallEndedEvent
  | RecordingCompletedEvent
  | UnknownWebhookEvent;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBytes(body: WebhookRawBody): Uint8Array {
  if (typeof body === 'string') return encoder.encode(body);
  if (body instanceof Uint8Array) return body;
  if (body instanceof ArrayBuffer) return new Uint8Array(body);
  if (ArrayBuffer.isView(body))
    return new Uint8Array(body.buffer, body.byteOffset, body.byteLength);
  throw new TypeError(
    'Webhook body must be the raw request body (string, Buffer, Uint8Array or ArrayBuffer), ' +
      'not parsed JSON. Re-serialising changes the bytes and breaks the signature: ' +
      "with Express use express.raw({ type: 'application/json' }) on the webhook route.",
  );
}

function getHeader(headers: WebhookHeaders, name: string): string | undefined {
  if (!headers) return undefined;
  if (typeof (headers as Headers).get === 'function') {
    return (headers as Headers).get(name) ?? undefined;
  }
  if (Symbol.iterator in (headers as object) && !isPlainRecord(headers)) {
    for (const [k, v] of headers as Iterable<readonly [string, string]>) {
      if (k.toLowerCase() === name) return v;
    }
    return undefined;
  }
  for (const [k, v] of Object.entries(headers as Record<string, unknown>)) {
    if (k.toLowerCase() !== name || v === undefined || v === null) continue;
    if (Array.isArray(v)) return v.length ? String(v[0]) : undefined;
    return String(v);
  }
  return undefined;
}

function isPlainRecord(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function concat(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(a.length + b.length);
  out.set(a);
  out.set(b, a.length);
  return out;
}

function sign(secret: string, payload: Uint8Array): string {
  return toHex(hmacSha256(encoder.encode(secret), payload));
}

function checkTimestamp(raw: string, options: WebhookVerifyOptions): void {
  if (!/^\d+$/.test(raw.trim())) {
    throw new WebhookVerificationError(`Invalid webhook timestamp: ${JSON.stringify(raw)}`);
  }
  const tolerance = options.tolerance ?? DEFAULT_TOLERANCE_SECONDS;
  const now = options.now ?? Math.floor(Date.now() / 1000);
  const age = Math.abs(now - Number(raw));
  if (age > tolerance) {
    throw new WebhookVerificationError(
      `Webhook timestamp is outside the ${tolerance}s tolerance (${Math.round(age)}s off).`,
    );
  }
}

const PASCAL_OVERRIDES: Record<string, string> = {
  CallUUID: 'callUuid',
  RequestID: 'requestId',
  AccountId: 'accountId',
  AccountID: 'accountId',
  TrunkID: 'trunkId',
  SIPCallID: 'sipCallId',
  SourceIP: 'sourceIp',
  MOS: 'mos',
  TransferID: 'transferId',
  DialCallerID: 'dialCallerId',
  BridgeUUID: 'bridgeUuid',
  RecordingURL: 'recordingUrl',
};

function camelKey(key: string): string {
  const override = PASCAL_OVERRIDES[key];
  if (override) return override;
  if (key.includes('_')) return key.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  return key.charAt(0).toLowerCase() + key.slice(1);
}

function camelize(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) out[camelKey(k)] = v;
  return out;
}

function classify(
  headerEvent: string | undefined,
  body: Record<string, unknown>,
): WebhookEvent['type'] {
  const bodyEvent = typeof body.Event === 'string' ? body.Event : undefined;
  if (bodyEvent === 'DialAction') return 'dial.action';
  switch (headerEvent) {
    case 'call.ringing':
    case 'call.answered':
    case 'call.hangup':
    case 'call.ended':
    case 'recording.completed':
      return headerEvent;
  }
  if (body.event === 'recording.completed') return 'recording.completed';
  if (bodyEvent === 'Ring') return 'call.ringing';
  if (bodyEvent === 'Hangup') return 'call.hangup';
  if (bodyEvent === 'Status') {
    if (body.Status === 'ringing') return 'call.ringing';
    if (body.Status === 'answered') return 'call.answered';
    return 'call.hangup';
  }
  return 'unknown';
}

// ---------------------------------------------------------------------------
// Webhooks
// ---------------------------------------------------------------------------

/**
 * Verify and parse webhooks TryVox sends.
 *
 * ```ts
 * // Express: keep the raw body on the webhook route.
 * app.post('/tryvox/hangup', express.raw({ type: 'application/json' }), (req, res) => {
 *   const event = client.webhooks.constructEvent(req.body, req.headers, process.env.TRYVOX_WEBHOOK_SECRET);
 *   if (event.type === 'call.hangup') console.log(event.data.callUuid, event.data.status);
 *   res.sendStatus(200);
 * });
 *
 * // Fetch-style handlers (Next.js route handlers, Workers, Bun, Deno):
 * const event = await client.webhooks.constructEventFromRequest(request, secret);
 * ```
 */
export class Webhooks {
  #defaultSecret: string | undefined;

  constructor(defaultSecret?: string) {
    this.#defaultSecret = defaultSecret;
  }

  #secret(secret: string | undefined): string {
    const resolved = secret ?? this.#defaultSecret;
    if (!resolved) {
      throw new TryVoxError(
        'No webhook secret: pass one to verify(), or set webhookSecret on the client.',
      );
    }
    return resolved;
  }

  /**
   * Checks a webhook's signature and timestamp. Throws
   * {@link WebhookVerificationError} when either is wrong; returns nothing
   * when the webhook is genuine.
   *
   * Verifies `X-TryVox-Signature` (`t=…,v1=<hex HMAC-SHA256 of "{timestamp}.{body}">`)
   * against `X-TryVox-Timestamp`. When that header is absent it falls back to
   * the legacy `X-Webhook-Signature` (`sha256=<hex HMAC-SHA256 of the body>`),
   * which account subscriptions still send.
   *
   * @param rawBody The exact request body bytes, before JSON parsing.
   * @param headers The request headers.
   * @param secret The signing secret. Defaults to the client's `webhookSecret`.
   * @param options Timestamp tolerance in seconds (default 300), or options.
   */
  verify(
    rawBody: WebhookRawBody,
    headers: WebhookHeaders,
    secret?: string,
    options: WebhookVerifyOptions | number = {},
  ): void {
    const opts = typeof options === 'number' ? { tolerance: options } : options;
    const key = this.#secret(secret);
    const body = toBytes(rawBody);

    const signatureHeader = getHeader(headers, SIGNATURE_HEADER);
    if (signatureHeader) {
      const pairs = signatureHeader.split(',').map((part) => {
        const i = part.indexOf('=');
        return i === -1
          ? ['', '']
          : [part.slice(0, i).trim().toLowerCase(), part.slice(i + 1).trim()];
      });
      const signatures = pairs.filter(([k]) => k === 'v1').map(([, v]) => v!.toLowerCase());
      const timestamp = getHeader(headers, TIMESTAMP_HEADER) ?? pairs.find(([k]) => k === 't')?.[1];
      if (!timestamp) throw new WebhookVerificationError('Missing X-TryVox-Timestamp header.');
      if (signatures.length === 0) {
        throw new WebhookVerificationError('X-TryVox-Signature has no v1 signature.');
      }
      const t = pairs.find(([k]) => k === 't')?.[1];
      if (t !== undefined && t !== timestamp.trim()) {
        throw new WebhookVerificationError(
          'X-TryVox-Signature t= does not match X-TryVox-Timestamp.',
        );
      }
      checkTimestamp(timestamp, opts);
      const expected = sign(key, concat(encoder.encode(`${timestamp.trim()}.`), body));
      if (!signatures.some((candidate) => timingSafeEqual(candidate, expected))) {
        throw new WebhookVerificationError('Webhook signature does not match.');
      }
      return;
    }

    const legacy = getHeader(headers, LEGACY_SIGNATURE_HEADER);
    if (legacy) {
      const legacyTimestamp = getHeader(headers, LEGACY_TIMESTAMP_HEADER);
      if (legacyTimestamp) checkTimestamp(legacyTimestamp, opts);
      const value = legacy.trim();
      const candidate = (value.toLowerCase().startsWith('sha256=') ? value.slice(7) : value)
        .trim()
        .toLowerCase();
      if (!timingSafeEqual(candidate, sign(key, body))) {
        throw new WebhookVerificationError('Webhook signature does not match.');
      }
      return;
    }

    throw new WebhookVerificationError(
      'Missing X-TryVox-Signature header. TryVox sends webhooks unsigned when no secret is ' +
        'set on the call, application or subscription.',
    );
  }

  /**
   * Verifies a webhook and returns it as a typed event. The event name comes
   * from the `X-TryVox-Event` header when sent (call.ended bodies say
   * `"Event": "Hangup"`), otherwise from the body.
   */
  constructEvent(
    rawBody: WebhookRawBody,
    headers: WebhookHeaders,
    secret?: string,
    options?: WebhookVerifyOptions | number,
  ): WebhookEvent {
    this.verify(rawBody, headers, secret, options);
    return this.parseEvent(rawBody, headers);
  }

  /**
   * Parses a webhook into a typed event **without verifying it**. Use only for
   * webhooks you have verified some other way, or that are deliberately
   * unsigned.
   */
  parseEvent(rawBody: WebhookRawBody, headers: WebhookHeaders = {}): WebhookEvent {
    const text = typeof rawBody === 'string' ? rawBody : decoder.decode(toBytes(rawBody));
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      throw new TryVoxError('Webhook body is not valid JSON.', { cause: err });
    }
    const attempt = getHeader(headers, DELIVERY_ATTEMPT_HEADER);
    const base: EventBase = {
      eventHeader: getHeader(headers, EVENT_HEADER),
      deliveryId: getHeader(headers, DELIVERY_HEADER),
      deliveryAttempt: attempt && /^\d+$/.test(attempt) ? Number(attempt) : undefined,
    };
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...base, type: 'unknown', data: {}, raw: parsed };
    }
    const body = parsed as Record<string, unknown>;
    const type = classify(base.eventHeader, body);
    const data = camelize(body);
    return { ...base, type, data, raw: body } as WebhookEvent;
  }

  /**
   * Verifies a Fetch API `Request` and returns the typed event. Reads the body,
   * so the request cannot be read again afterwards (clone it first if needed).
   */
  async constructEventFromRequest(
    request: Request,
    secret?: string,
    options?: WebhookVerifyOptions | number,
  ): Promise<WebhookEvent> {
    const body = new Uint8Array(await request.arrayBuffer());
    return this.constructEvent(body, request.headers, secret, options);
  }

  /**
   * Produces the headers TryVox would send for this body. Useful for testing
   * your webhook handler.
   */
  sign(
    rawBody: WebhookRawBody,
    secret?: string,
    timestamp: number = Math.floor(Date.now() / 1000),
  ): { 'X-TryVox-Timestamp': string; 'X-TryVox-Signature': string } {
    const key = this.#secret(secret);
    const t = String(Math.floor(timestamp));
    const signature = sign(key, concat(encoder.encode(`${t}.`), toBytes(rawBody)));
    return { 'X-TryVox-Timestamp': t, 'X-TryVox-Signature': `t=${t},v1=${signature}` };
  }
}

/** A {@link Webhooks} instance with no default secret, for use without a client. */
export const webhooks = new Webhooks();
