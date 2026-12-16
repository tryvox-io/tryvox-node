import type { RequestOptions } from '../core/http.js';
import { Page, PagePromise } from '../core/pagination.js';
import type { Query } from '../core/pagination.js';
import { path } from '../core/utils.js';
import type { PaginationMeta, Recording, RecordingListParams } from '../types.js';
import { APIResource, unwrap } from './base.js';

/** Call recordings. */
export class Recordings extends APIResource {
  /** Lists recordings, newest first. `GET /account/{auth_id}/recordings` */
  list(
    params: RecordingListParams = {},
    options?: RequestOptions,
  ): PagePromise<Page<Recording>, Recording> {
    const fetchPage = async (query: Query): Promise<Page<Recording>> => {
      const res = await this._request('GET', `/account/${this._authId}/recordings`, {
        query,
        options,
      });
      const body = res.body as { meta: PaginationMeta };
      return new Page(unwrap<Recording[]>(res), body.meta, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /**
   * Gets one recording's metadata. A deleted recording is a 410 `APIError`.
   * `GET /account/{auth_id}/recordings/{id}`
   */
  async get(id: string, options?: RequestOptions): Promise<Recording> {
    return unwrap<Recording>(
      await this._request('GET', `/account/${this._authId}/recordings${path`/${id}`}`, { options }),
    );
  }
}
