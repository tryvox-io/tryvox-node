import { ConnectionError, TimeoutError, errorFromResponse, parseRetryAfter } from '../errors.js';
import { VERSION } from '../version.js';
import { base64, sleep } from './utils.js';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';

/** Minimal logger interface. `console` satisfies it. */
export interface Logger {
  debug(message: string, ...args: unknown[]): void;
}

/** Options accepted by every method as its last argument. */
export interface RequestOptions {
  /** Per-request timeout in milliseconds. Overrides the client's `timeout`. */
  timeout?: number;
  /** Per-request retry budget. Overrides the client's `maxRetries`. */
  maxRetries?: number;
  /** Extra headers for this request. */
  headers?: Record<string, string>;
  /** Abort the request (and any pending retry). */
  signal?: AbortSignal;
}

export interface HttpConfig {
  authId: string;
  authToken: string;
  baseURL: string;
  timeout: number;
  maxRetries: number;
  fetch: typeof fetch;
  defaultHeaders: Record<string, string>;
  logger: Logger | undefined;
}

export interface RawResponse {
  status: number;
  headers: Headers;
  /** Parsed JSON, the raw text for a non-JSON body, or undefined for an empty one. */
  body: unknown;
}

export interface RequestSpec {
  method: HttpMethod;
  path: string;
  query?: Record<string, unknown> | undefined;
  body?: unknown;
  options?: RequestOptions | undefined;
}

/** Methods whose 5xx and connection failures are safe to retry. */
const IDEMPOTENT: ReadonlySet<HttpMethod> = new Set(['GET', 'HEAD', 'PUT', 'DELETE']);
const RETRYABLE_5XX: ReadonlySet<number> = new Set([502, 503, 504]);

const INITIAL_DELAY_MS = 500;
const MAX_DELAY_MS = 8_000;
/** Upper bound on a server-requested Retry-After, so a bad header cannot hang a caller. */
const MAX_RETRY_AFTER_MS = 60_000;

/**
 * Backoff before retry number `retry` (0-based): 0.5s, 1s, 2s, 4s, 8s, 8s…
 * with up to 25% jitter subtracted so clients spread out.
 */
export function backoffDelay(retry: number, random: () => number = Math.random): number {
  const base = Math.min(INITIAL_DELAY_MS * 2 ** retry, MAX_DELAY_MS);
  return Math.round(base * (1 - 0.25 * random()));
}

/**
 * Should a failed attempt be retried?
 *
 * - 429 is retried for every method, POST included: the API refused the
 *   request before doing anything, so a retry cannot place a call twice.
 * - 502, 503, 504 and connection failures are retried only for GET, HEAD, PUT
 *   and DELETE. A POST or PATCH that may have reached the server is never
 *   retried, so `calls.create` can never ring a phone twice.
 */
export function isRetryable(method: HttpMethod, failure: { status?: number }): boolean {
  if (failure.status === 429) return true;
  if (!IDEMPOTENT.has(method)) return false;
  if (failure.status === undefined) return true; // connection error or timeout
  return RETRYABLE_5XX.has(failure.status);
}

export function buildQuery(query: Record<string, unknown> | undefined): string {
  if (!query) return '';
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const v of value) params.append(key, String(v));
    } else if (value instanceof Date) {
      params.append(key, value.toISOString());
    } else {
      params.append(key, String(value));
    }
  }
  const s = params.toString();
  return s ? `?${s}` : '';
}

export class HttpClient {
  readonly config: Readonly<Omit<HttpConfig, 'authToken'>>;
  #authorization: string;

  constructor(config: HttpConfig) {
    const { authToken, ...rest } = config;
    this.config = Object.freeze({ ...rest, baseURL: rest.baseURL.replace(/\/+$/, '') });
    this.#authorization = `Basic ${base64(`${config.authId}:${authToken}`)}`;
  }

  /** Authorization and identification headers, for fetching URLs the API hands back. */
  authHeaders(): Record<string, string> {
    return { Authorization: this.#authorization, 'User-Agent': `tryvox-node/${VERSION}` };
  }

  async request(spec: RequestSpec): Promise<RawResponse> {
    const { method, options = {} } = spec;
    const maxRetries = Math.max(0, options.maxRetries ?? this.config.maxRetries);
    const url = this.config.baseURL + spec.path + buildQuery(spec.query);

    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...this.authHeaders(),
      ...this.config.defaultHeaders,
      ...options.headers,
    };
    let body: string | undefined;
    if (spec.body !== undefined) {
      body = JSON.stringify(spec.body);
      headers['Content-Type'] = 'application/json';
    }

    for (let attempt = 0; ; attempt++) {
      let response: Response;
      try {
        response = await this.#send(url, method, headers, body, options);
      } catch (err) {
        if (!(err instanceof ConnectionError)) throw err;
        if (options.signal?.aborted || attempt >= maxRetries || !isRetryable(method, {})) {
          throw err;
        }
        const delay = backoffDelay(attempt);
        this.#log(`${method} ${spec.path} failed (${err.message}); retrying in ${delay}ms`);
        await sleep(delay, options.signal);
        continue;
      }

      const parsed = await readBody(response);
      if (response.ok) {
        this.#log(
          `${method} ${spec.path} -> ${response.status}` +
            requestIdSuffix(response.headers.get('x-request-id')),
        );
        return { status: response.status, headers: response.headers, body: parsed };
      }

      const error = errorFromResponse(response.status, parsed, response.headers);
      this.#log(
        `${method} ${spec.path} -> ${response.status}${error.code ? ` ${error.code}` : ''}` +
          requestIdSuffix(error.requestId),
      );
      if (attempt >= maxRetries || !isRetryable(method, { status: response.status })) throw error;

      const retryAfter = parseRetryAfter(response.headers.get('retry-after'));
      const delay =
        retryAfter !== undefined
          ? Math.min(retryAfter * 1000, MAX_RETRY_AFTER_MS)
          : backoffDelay(attempt);
      this.#log(`retrying ${method} ${spec.path} in ${delay}ms`);
      await sleep(delay, options.signal);
    }
  }

  async #send(
    url: string,
    method: HttpMethod,
    headers: Record<string, string>,
    body: string | undefined,
    options: RequestOptions,
  ): Promise<Response> {
    const timeout = options.timeout ?? this.config.timeout;
    const controller = new AbortController();
    let timedOut = false;
    const timer =
      timeout > 0 && Number.isFinite(timeout)
        ? setTimeout(() => {
            timedOut = true;
            controller.abort();
          }, timeout)
        : undefined;
    const onAbort = () => controller.abort(options.signal?.reason);
    if (options.signal) {
      if (options.signal.aborted) onAbort();
      else options.signal.addEventListener('abort', onAbort, { once: true });
    }

    try {
      const response = await this.config.fetch(url, {
        method,
        headers,
        body,
        signal: controller.signal,
      });
      return response;
    } catch (err) {
      if (timedOut) throw new TimeoutError(`Request timed out after ${timeout}ms.`, { cause: err });
      if (options.signal?.aborted) {
        throw new ConnectionError('Request was aborted.', { cause: err });
      }
      throw new ConnectionError(
        `Connection error: ${err instanceof Error ? err.message : String(err)}`,
        { cause: err },
      );
    } finally {
      if (timer) clearTimeout(timer);
      options.signal?.removeEventListener('abort', onAbort);
    }
  }

  #log(message: string): void {
    // Only method, path, status, error code and request ID are ever logged:
    // never headers, query strings or bodies, which can carry credentials
    // (API keys, webhook secrets, AI integration settings).
    this.config.logger?.debug(`[tryvox] ${message}`);
  }
}

function requestIdSuffix(requestId: string | null | undefined): string {
  return requestId ? ` (request_id ${requestId})` : '';
}

async function readBody(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) return undefined;
  let text: string;
  try {
    text = await response.text();
  } catch (err) {
    throw new ConnectionError('Failed to read the response body.', { cause: err });
  }
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
