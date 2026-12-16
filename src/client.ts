import { HttpClient } from './core/http.js';
import type { Logger } from './core/http.js';
import { readEnv } from './core/utils.js';
import * as Errors from './errors.js';
import { Applications } from './resources/applications.js';
import { AiCalls, AiIntegrations, AiProviders } from './resources/ai.js';
import { Calls } from './resources/calls.js';
import { Cdrs, resolveApiUrl } from './resources/cdrs.js';
import { Numbers } from './resources/numbers.js';
import { Recordings } from './resources/recordings.js';
import { TransferSettingsResource } from './resources/transfer-settings.js';
import { VERSION } from './version.js';
import { VoxML } from './voxml.js';
import { Webhooks } from './webhooks/index.js';

export const DEFAULT_BASE_URL = 'https://api.tryvox.io/v1';
export const DEFAULT_TIMEOUT_MS = 60_000;
export const DEFAULT_MAX_RETRIES = 2;

export interface ClientOptions {
  /** API key Auth ID. Defaults to the `TRYVOX_AUTH_ID` environment variable. */
  authId?: string | undefined;
  /** API key Auth Token. Defaults to the `TRYVOX_AUTH_TOKEN` environment variable. */
  authToken?: string | undefined;
  /** API base URL, ending in `/v1`. Default `https://api.tryvox.io/v1`. */
  baseURL?: string | undefined;
  /** Request timeout in milliseconds, per attempt. Default 60000. */
  timeout?: number | undefined;
  /** Retries after the first attempt. Default 2. See the README for what is retried. */
  maxRetries?: number | undefined;
  /** A Fetch implementation. Defaults to the global `fetch`. */
  fetch?: typeof fetch | undefined;
  /** Headers sent with every request. */
  defaultHeaders?: Record<string, string> | undefined;
  /** Default secret for `client.webhooks.verify()` and `constructEvent()`. */
  webhookSecret?: string | undefined;
  /**
   * Receives one debug line per request and retry (method, path, status,
   * error code, request ID). Bodies, headers and query strings are never logged.
   */
  logger?: Logger | undefined;
}

/**
 * The TryVox API client.
 *
 * ```ts
 * import TryVox from 'tryvox';
 *
 * const client = new TryVox({ authId: 'TJ…', authToken: '…' });
 * const call = await client.calls.create({
 *   from: '+918045671234',
 *   to: '+919812345678',
 *   answer_url: 'https://example.com/answer',
 * });
 * ```
 */
export class TryVox {
  static readonly VERSION = VERSION;
  static readonly DEFAULT_BASE_URL = DEFAULT_BASE_URL;

  static readonly TryVoxError = Errors.TryVoxError;
  static readonly APIError = Errors.APIError;
  static readonly ValidationError = Errors.ValidationError;
  static readonly AuthenticationError = Errors.AuthenticationError;
  static readonly PermissionDeniedError = Errors.PermissionDeniedError;
  static readonly NotFoundError = Errors.NotFoundError;
  static readonly ConflictError = Errors.ConflictError;
  static readonly RateLimitError = Errors.RateLimitError;
  static readonly InternalServerError = Errors.InternalServerError;
  static readonly ConnectionError = Errors.ConnectionError;
  static readonly TimeoutError = Errors.TimeoutError;
  static readonly WebhookVerificationError = Errors.WebhookVerificationError;

  static readonly VoxML = VoxML;
  static readonly Webhooks = Webhooks;

  /** Place, inspect and control calls. */
  readonly calls: Calls;
  /** Search, buy and manage phone numbers. */
  readonly numbers: Numbers;
  /** Voice applications. */
  readonly applications: Applications;
  /** Voice AI providers you can connect. */
  readonly aiProviders: AiProviders;
  /** Connected voice AI providers and their number bindings. */
  readonly aiIntegrations: AiIntegrations;
  /** Calls handled by an AI agent integration. */
  readonly aiCalls: AiCalls;
  /** Call detail records. */
  readonly cdrs: Cdrs;
  /** Call recordings. */
  readonly recordings: Recordings;
  /** Account transfer defaults. */
  readonly transferSettings: TransferSettingsResource;
  /** Webhook signature verification and typed events. */
  readonly webhooks: Webhooks;

  readonly #http: HttpClient;

  constructor(options: ClientOptions = {}) {
    const authId = options.authId ?? readEnv('TRYVOX_AUTH_ID');
    const authToken = options.authToken ?? readEnv('TRYVOX_AUTH_TOKEN');
    if (!authId || !authToken) {
      throw new Errors.TryVoxError(
        'Missing credentials: pass { authId, authToken } or set the TRYVOX_AUTH_ID and ' +
          'TRYVOX_AUTH_TOKEN environment variables. To verify webhooks without a client, ' +
          "use `import { webhooks } from 'tryvox'`.",
      );
    }
    const fetchImpl = options.fetch ?? globalThis.fetch?.bind(globalThis);
    if (!fetchImpl) {
      throw new Errors.TryVoxError(
        'No fetch implementation found: use Node.js 18 or newer, or pass { fetch }.',
      );
    }

    this.#http = new HttpClient({
      authId,
      authToken,
      baseURL: options.baseURL ?? readEnv('TRYVOX_BASE_URL') ?? DEFAULT_BASE_URL,
      timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
      maxRetries: options.maxRetries ?? DEFAULT_MAX_RETRIES,
      fetch: fetchImpl,
      defaultHeaders: options.defaultHeaders ?? {},
      logger: options.logger,
    });

    this.calls = new Calls(this.#http);
    this.numbers = new Numbers(this.#http);
    this.applications = new Applications(this.#http);
    this.aiProviders = new AiProviders(this.#http);
    this.aiIntegrations = new AiIntegrations(this.#http);
    this.aiCalls = new AiCalls(this.#http);
    this.cdrs = new Cdrs(this.#http);
    this.recordings = new Recordings(this.#http);
    this.transferSettings = new TransferSettingsResource(this.#http);
    this.webhooks = new Webhooks(options.webhookSecret);
  }

  /** The Auth ID requests are made with; fills every `{auth_id}` path segment. */
  get authId(): string {
    return this.#http.config.authId;
  }

  /** The API base URL, without a trailing slash. */
  get baseURL(): string {
    return this.#http.config.baseURL;
  }

  /**
   * Resolves a path the API returned (such as a call record's `recording_url`,
   * which already starts with `/v1`) into an absolute URL, without doubling
   * the base URL's `/v1`.
   */
  resolveUrl(path: string): string {
    return resolveApiUrl(this.#http.config.baseURL, path);
  }

  /**
   * The `Authorization` and `User-Agent` headers this client sends, for
   * fetching URLs the API hands back (recording `stream_url`, call record
   * `recording_url`). Contains your credentials: do not log it.
   */
  authHeaders(): Record<string, string> {
    return this.#http.authHeaders();
  }

  /** Keeps credentials out of `console.log(client)` and `util.inspect`. */
  [Symbol.for('nodejs.util.inspect.custom')](): string {
    return `TryVox { authId: '${this.authId}', baseURL: '${this.baseURL}' }`;
  }

  toJSON(): Record<string, string> {
    return { authId: this.authId, baseURL: this.baseURL };
  }
}

export default TryVox;
