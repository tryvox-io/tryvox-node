import type { RequestOptions } from '../core/http.js';
import { Page, PagePromise } from '../core/pagination.js';
import type { Query } from '../core/pagination.js';
import { path } from '../core/utils.js';
import type { Cdr, CdrDetail, CdrListParams, PaginationMeta } from '../types.js';
import { APIResource, unwrap } from './base.js';

/** Call detail records: every finished call. */
export class Cdrs extends APIResource {
  /** Lists call records, newest first. `GET /account/{auth_id}/cdr` */
  list(params: CdrListParams = {}, options?: RequestOptions): PagePromise<Page<Cdr>, Cdr> {
    const fetchPage = async (query: Query): Promise<Page<Cdr>> => {
      const res = await this._request('GET', `/account/${this._authId}/cdr`, { query, options });
      const body = res.body as { meta: PaginationMeta };
      return new Page(unwrap<Cdr[]>(res), body.meta, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /**
   * Gets one call record with its recording, transcript, media and transfer
   * details. Returns `{ cdr, stream_cdrs }`: the record is one level deeper
   * than on other gets. `GET /account/{auth_id}/cdr/{uuid}`
   */
  async get(uuid: string, options?: RequestOptions): Promise<CdrDetail> {
    return unwrap<CdrDetail>(
      await this._request('GET', `/account/${this._authId}/cdr${path`/${uuid}`}`, { options }),
    );
  }

  /**
   * The absolute URL of a call record's recording, or undefined when it has
   * none. The API's `recording_url` is a path that already starts with `/v1`;
   * this resolves it against the client's base URL without doubling `/v1`.
   * Fetch it with `client.authHeaders()`.
   */
  recordingUrl(record: { recording_url?: string | null } | string): string | undefined {
    const value = typeof record === 'string' ? record : record.recording_url;
    if (!value) return undefined;
    return resolveApiUrl(this._http.config.baseURL, value);
  }
}

/**
 * Resolves a path the API returned against the base URL. Absolute URLs pass
 * through. A path that already carries the base URL's path prefix (such as
 * `/v1/...` against `https://api.tryvox.io/v1`) is joined to the origin, so
 * the prefix is not doubled.
 */
export function resolveApiUrl(baseURL: string, value: string): string {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) return value;
  const base = new URL(baseURL.replace(/\/+$/, '') + '/');
  const prefix = base.pathname.replace(/\/+$/, '');
  const rel = value.startsWith('/') ? value : `/${value}`;
  if (prefix && (rel === prefix || rel.startsWith(`${prefix}/`))) return base.origin + rel;
  return base.origin + prefix + rel;
}
