import type { HttpClient, RequestOptions, RawResponse, HttpMethod } from '../core/http.js';
import { TryVoxError } from '../errors.js';

/** Shared plumbing for resource classes. Not part of the public API. */
export abstract class APIResource {
  protected readonly _http: HttpClient;

  constructor(http: HttpClient) {
    this._http = http;
  }

  /** The client's Auth ID, URL-encoded, for `{auth_id}` path segments. */
  protected get _authId(): string {
    return encodeURIComponent(this._http.config.authId);
  }

  protected _request(
    method: HttpMethod,
    path: string,
    init: { query?: object | undefined; body?: unknown; options?: RequestOptions | undefined } = {},
  ): Promise<RawResponse> {
    return this._http.request({
      method,
      path,
      query: init.query as Record<string, unknown> | undefined,
      body: init.body,
      options: init.options,
    });
  }
}

/** Returns `body.data` from the standard `{"data": ...}` envelope. */
export function unwrap<T>(res: RawResponse): T {
  const body = res.body;
  if (body && typeof body === 'object' && 'data' in body) {
    return (body as { data: T }).data;
  }
  throw new TryVoxError(
    `Unexpected response (status ${res.status}): expected a {"data": ...} envelope.`,
  );
}

/** Returns a bare (unwrapped) JSON object body. */
export function bare<T>(res: RawResponse): T {
  if (res.body && typeof res.body === 'object') return res.body as T;
  throw new TryVoxError(`Unexpected response (status ${res.status}): expected a JSON object.`);
}
