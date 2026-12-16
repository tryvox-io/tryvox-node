import type { RequestOptions } from '../core/http.js';
import type { TransferSettings, TransferSettingsUpdateParams } from '../types.js';
import { APIResource, unwrap } from './base.js';

/** The account's defaults for call transfers. */
export class TransferSettingsResource extends APIResource {
  /** Gets the account's own settings and the effective values. `GET /account/{auth_id}/settings/transfer` */
  async get(options?: RequestOptions): Promise<TransferSettings> {
    return unwrap<TransferSettings>(
      await this._request('GET', `/account/${this._authId}/settings/transfer`, { options }),
    );
  }

  /**
   * Updates the settings. A field left out is unchanged; `null` or `""` clears
   * it. `PUT /account/{auth_id}/settings/transfer`
   */
  async update(
    params: TransferSettingsUpdateParams,
    options?: RequestOptions,
  ): Promise<TransferSettings> {
    return unwrap<TransferSettings>(
      await this._request('PUT', `/account/${this._authId}/settings/transfer`, {
        body: params,
        options,
      }),
    );
  }
}
