import type { RequestOptions } from '../core/http.js';
import { HasMorePage, Page, PagePromise } from '../core/pagination.js';
import type { Query } from '../core/pagination.js';
import { path } from '../core/utils.js';
import type {
  InventoryMeta,
  NumberAssignApplicationParams,
  NumberBuyParams,
  NumberListParams,
  NumberSearchParams,
  PaginationMeta,
  PhoneNumber,
} from '../types.js';
import { APIResource, unwrap } from './base.js';

/** Search, buy and manage phone numbers. */
export class Numbers extends APIResource {
  /**
   * Searches numbers you can buy. Paged by `meta.has_more` (no total).
   * `GET /account/{auth_id}/inventory/numbers`
   */
  search(
    params: NumberSearchParams = {},
    options?: RequestOptions,
  ): PagePromise<HasMorePage<PhoneNumber>, PhoneNumber> {
    const fetchPage = async (query: Query): Promise<HasMorePage<PhoneNumber>> => {
      const res = await this._request('GET', `/account/${this._authId}/inventory/numbers`, {
        query,
        options,
      });
      const body = res.body as { data: PhoneNumber[]; meta: InventoryMeta };
      return new HasMorePage(unwrap<PhoneNumber[]>(res), body.meta, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /**
   * Buys one number from inventory. Charges the setup fee and first month.
   * `POST /account/{auth_id}/numbers/purchase-from-inventory`
   */
  async buy(params: NumberBuyParams, options?: RequestOptions): Promise<PhoneNumber> {
    return unwrap<PhoneNumber>(
      await this._request('POST', `/account/${this._authId}/numbers/purchase-from-inventory`, {
        body: params,
        options,
      }),
    );
  }

  /** Lists your numbers. `GET /account/{auth_id}/numbers` */
  list(
    params: NumberListParams = {},
    options?: RequestOptions,
  ): PagePromise<Page<PhoneNumber>, PhoneNumber> {
    const fetchPage = async (query: Query): Promise<Page<PhoneNumber>> => {
      const res = await this._request('GET', `/account/${this._authId}/numbers`, {
        query,
        options,
      });
      const body = res.body as { meta: PaginationMeta };
      return new Page(unwrap<PhoneNumber[]>(res), body.meta, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /** Gets one of your numbers by E.164. `GET /account/{auth_id}/numbers/{e164}` */
  async get(e164: string, options?: RequestOptions): Promise<PhoneNumber> {
    return unwrap<PhoneNumber>(
      await this._request('GET', `/account/${this._authId}/numbers${path`/${e164}`}`, { options }),
    );
  }

  /**
   * Sends inbound calls on a number to a voice application. A number already
   * on an application is refused with a 409 `ConflictError`.
   * `POST /account/{auth_id}/numbers/{e164}/application`
   */
  async assignApplication(
    e164: string,
    params: NumberAssignApplicationParams,
    options?: RequestOptions,
  ): Promise<PhoneNumber> {
    return unwrap<PhoneNumber>(
      await this._request('POST', `/account/${this._authId}/numbers${path`/${e164}`}/application`, {
        body: params,
        options,
      }),
    );
  }
}
