import type { RequestOptions } from '../core/http.js';
import { Page, PagePromise } from '../core/pagination.js';
import type { Query } from '../core/pagination.js';
import { path } from '../core/utils.js';
import type {
  Application,
  ApplicationCreateParams,
  ApplicationListParams,
  ApplicationUpdateParams,
  PaginationMeta,
} from '../types.js';
import { APIResource, unwrap } from './base.js';

/** Voice applications: the URLs that tell TryVox what to do with calls on a number. */
export class Applications extends APIResource {
  /** Lists applications. `GET /voice/applications` */
  list(
    params: ApplicationListParams = {},
    options?: RequestOptions,
  ): PagePromise<Page<Application>, Application> {
    const fetchPage = async (query: Query): Promise<Page<Application>> => {
      const res = await this._request('GET', '/voice/applications', { query, options });
      const body = res.body as { meta: PaginationMeta };
      return new Page(unwrap<Application[]>(res), body.meta, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /** Creates an application. `POST /voice/applications` */
  async create(params: ApplicationCreateParams, options?: RequestOptions): Promise<Application> {
    return unwrap<Application>(
      await this._request('POST', '/voice/applications', { body: params, options }),
    );
  }

  /** Gets one application. `GET /voice/applications/{id}` */
  async get(id: string, options?: RequestOptions): Promise<Application> {
    return unwrap<Application>(
      await this._request('GET', path`/voice/applications/${id}`, { options }),
    );
  }

  /**
   * Changes only the fields sent. Numbers on the application use the new URLs
   * at once. `PATCH /voice/applications/{id}`
   */
  async update(
    id: string,
    params: ApplicationUpdateParams,
    options?: RequestOptions,
  ): Promise<Application> {
    return unwrap<Application>(
      await this._request('PATCH', path`/voice/applications/${id}`, { body: params, options }),
    );
  }

  /** Deletes an application. Cannot be undone. `DELETE /voice/applications/{id}` */
  async delete(id: string, options?: RequestOptions): Promise<void> {
    await this._request('DELETE', path`/voice/applications/${id}`, { options });
  }
}
