/**
 * Error classes thrown by the SDK.
 *
 * Every error extends {@link TryVoxError}. HTTP errors extend {@link APIError}
 * and carry the status, the API's error code and message, and the request ID.
 *
 * `instanceof` works even when an application ends up loading both the ESM
 * and the CommonJS build of this package (the "dual package hazard"): each
 * error is branded with a registry symbol and the classes check the brand.
 */

const KINDS = Symbol.for('tryvox.error.kinds');

type Branded = { [KINDS]?: readonly string[] };

/** Base class for every error thrown by the SDK. */
export class TryVoxError extends Error {
  /** Stable identifier used for cross-build `instanceof` checks. */
  static readonly kind: string = 'TryVoxError';

  constructor(message: string, options?: { cause?: unknown }) {
    super(message);
    if (options && 'cause' in options) {
      Object.defineProperty(this, 'cause', {
        value: options.cause,
        enumerable: false,
        writable: true,
        configurable: true,
      });
    }
    const kinds: string[] = [];
    for (let ctor = new.target as unknown; ctor && ctor !== Error;) {
      const kind = (ctor as { kind?: string }).kind;
      if (kind && !kinds.includes(kind)) kinds.push(kind);
      ctor = Object.getPrototypeOf(ctor);
    }
    Object.defineProperty(this, KINDS, { value: kinds, enumerable: false });
    Object.defineProperty(this, 'name', {
      value: (new.target as { kind?: string }).kind ?? 'TryVoxError',
      enumerable: false,
      writable: true,
      configurable: true,
    });
  }

  static override [Symbol.hasInstance](value: unknown): boolean {
    if (Function.prototype[Symbol.hasInstance].call(this, value)) return true;
    if (!value || typeof value !== 'object') return false;
    const kinds = (value as Branded)[KINDS];
    return Array.isArray(kinds) && kinds.includes((this as unknown as { kind: string }).kind);
  }
}

/** One field-level problem reported with a validation error. */
export interface ErrorDetail {
  field?: string;
  reason?: string;
}

export interface APIErrorInit {
  status: number;
  code?: string | undefined;
  message?: string | undefined;
  requestId?: string | undefined;
  details?: ErrorDetail[] | undefined;
  body?: unknown;
  headers?: Headers | undefined;
}

/** An error response from the TryVox API. */
export class APIError extends TryVoxError {
  static override readonly kind: string = 'APIError';

  /** HTTP status code. */
  readonly status: number;
  /** The API's error code, such as `NOT_FOUND`. Branch on this, not on the message. */
  readonly code: string | undefined;
  /** Request ID from the `X-Request-ID` header, or the error body when the header is absent. */
  readonly requestId: string | undefined;
  /** Field-level details, when the API sent any. */
  readonly details: ErrorDetail[];
  /** The response body: parsed JSON when it was JSON, otherwise the raw text. */
  readonly body: unknown;
  /** The response headers. */
  readonly headers: Headers | undefined;

  constructor(init: APIErrorInit) {
    const message = init.message || `Request failed with status ${init.status}`;
    super(init.code ? `${init.status} ${init.code}: ${message}` : `${init.status}: ${message}`);
    this.status = init.status;
    this.code = init.code;
    this.requestId = init.requestId;
    this.details = init.details ?? [];
    this.body = init.body;
    this.headers = init.headers;
  }
}

/** 400 or 422, or an AI endpoint's `INVALID_BODY` / `BAD_REQUEST` code. */
export class ValidationError extends APIError {
  static override readonly kind: string = 'ValidationError';
}

/** 401: the Auth ID or Auth Token is wrong, or the key was revoked. */
export class AuthenticationError extends APIError {
  static override readonly kind: string = 'AuthenticationError';
}

/** 403: the key is valid but may not do this (role, key scope, KYC). */
export class PermissionDeniedError extends APIError {
  static override readonly kind: string = 'PermissionDeniedError';
}

/** 404: the resource does not exist, or is not visible to this account. */
export class NotFoundError extends APIError {
  static override readonly kind: string = 'NotFoundError';
}

/** 409: the request conflicts with the resource's current state. */
export class ConflictError extends APIError {
  static override readonly kind: string = 'ConflictError';
}

/**
 * 429. On TryVox this is call capacity (concurrent calls or calls per second),
 * not an HTTP request limit.
 */
export class RateLimitError extends APIError {
  static override readonly kind: string = 'RateLimitError';

  /** Seconds to wait, from the `Retry-After` header, when the API sent one. */
  readonly retryAfter: number | undefined;

  constructor(init: APIErrorInit & { retryAfter?: number | undefined }) {
    super(init);
    this.retryAfter = init.retryAfter;
  }
}

/** Any 5xx response. */
export class InternalServerError extends APIError {
  static override readonly kind: string = 'InternalServerError';
}

/** The request could not be sent, or no response arrived. */
export class ConnectionError extends TryVoxError {
  static override readonly kind: string = 'ConnectionError';

  constructor(message = 'Connection error.', options?: { cause?: unknown }) {
    super(message, options);
  }
}

/** No response arrived within the configured timeout. */
export class TimeoutError extends ConnectionError {
  static override readonly kind: string = 'TimeoutError';

  constructor(message = 'Request timed out.', options?: { cause?: unknown }) {
    super(message, options);
  }
}

/** A webhook failed signature or timestamp verification. */
export class WebhookVerificationError extends TryVoxError {
  static override readonly kind: string = 'WebhookVerificationError';
}

/** Parses a `Retry-After` header (delta-seconds or an HTTP date) into seconds. */
export function parseRetryAfter(
  value: string | null | undefined,
  now = Date.now(),
): number | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  const date = Date.parse(trimmed);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, (date - now) / 1000);
}

const VALIDATION_CODES = new Set(['INVALID_BODY', 'BAD_REQUEST', 'VALIDATION_ERROR']);

/** Builds the right error subclass for an HTTP error response. */
export function errorFromResponse(status: number, body: unknown, headers?: Headers): APIError {
  let code: string | undefined;
  let message: string | undefined;
  let bodyRequestId: string | undefined;
  let details: ErrorDetail[] | undefined;

  if (body && typeof body === 'object') {
    const err = (body as { error?: unknown }).error;
    if (err && typeof err === 'object') {
      const e = err as Record<string, unknown>;
      if (typeof e.code === 'string') code = e.code;
      if (typeof e.message === 'string') message = e.message;
      if (typeof e.request_id === 'string') bodyRequestId = e.request_id;
      if (Array.isArray(e.details)) details = e.details as ErrorDetail[];
    } else if (typeof err === 'string') {
      message = err;
    } else if (typeof (body as { message?: unknown }).message === 'string') {
      message = (body as { message: string }).message;
    }
  } else if (typeof body === 'string' && body.trim()) {
    message = body.trim().slice(0, 500);
  }

  const init: APIErrorInit = {
    status,
    code,
    message,
    requestId: headers?.get('x-request-id') ?? bodyRequestId,
    details,
    body,
    headers,
  };

  if (status === 400 || status === 422 || (code && VALIDATION_CODES.has(code) && status < 500)) {
    return new ValidationError(init);
  }
  switch (status) {
    case 401:
      return new AuthenticationError(init);
    case 403:
      return new PermissionDeniedError(init);
    case 404:
      return new NotFoundError(init);
    case 409:
      return new ConflictError(init);
    case 429:
      return new RateLimitError({
        ...init,
        retryAfter: parseRetryAfter(headers?.get('retry-after')),
      });
  }
  if (status >= 500) return new InternalServerError(init);
  return new APIError(init);
}
