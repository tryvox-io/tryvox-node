import type { RequestOptions } from '../core/http.js';
import { path } from '../core/utils.js';
import type {
  Call,
  CallCreateParams,
  CallListParams,
  CallPlayParams,
  CallRecordStartParams,
  CallSendDtmfParams,
  CallSpeakParams,
  CallTransferParams,
  Transfer,
} from '../types.js';
import { APIResource, unwrap } from './base.js';

/** Recording control for a live call. */
export class CallRecording extends APIResource {
  /**
   * Starts recording a live call. You are responsible for consent; recording
   * may be charged. `POST /voice/accounts/{auth_id}/calls/{call_uuid}/record`
   */
  async start(
    callUuid: string,
    params: CallRecordStartParams = {},
    options?: RequestOptions,
  ): Promise<void> {
    await this._request(
      'POST',
      `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/record`,
      {
        body: params,
        options,
      },
    );
  }

  /** Stops recording. `DELETE /voice/accounts/{auth_id}/calls/{call_uuid}/record` */
  async stop(callUuid: string, options?: RequestOptions): Promise<void> {
    await this._request(
      'DELETE',
      `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/record`,
      { options },
    );
  }
}

/** Place, inspect and control calls. */
export class Calls extends APIResource {
  /** Start and stop recording a live call. */
  readonly record: CallRecording = new CallRecording(this._http);

  /**
   * Places one outbound call. A real phone rings; if it is answered your
   * wallet is charged. `POST /voice/accounts/{auth_id}/calls`
   *
   * Never retried on a 5xx or a connection failure (only on 429, which the API
   * returns before doing anything), so this cannot ring a phone twice.
   */
  async create(params: CallCreateParams, options?: RequestOptions): Promise<Call> {
    return unwrap<Call>(
      await this._request('POST', `/voice/accounts/${this._authId}/calls`, {
        body: params,
        options,
      }),
    );
  }

  /** Lists calls from the last 24 hours. Not paginated. `GET /voice/accounts/{auth_id}/calls` */
  async list(params: CallListParams = {}, options?: RequestOptions): Promise<Call[]> {
    return unwrap<Call[]>(
      await this._request('GET', `/voice/accounts/${this._authId}/calls`, {
        query: params,
        options,
      }),
    );
  }

  /** Gets one call. `GET /voice/accounts/{auth_id}/calls/{call_uuid}` */
  async get(callUuid: string, options?: RequestOptions): Promise<Call> {
    return unwrap<Call>(
      await this._request('GET', `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}`, {
        options,
      }),
    );
  }

  /** Ends a live call for everyone on it. `DELETE /voice/accounts/{auth_id}/calls/{call_uuid}` */
  async hangup(callUuid: string, options?: RequestOptions): Promise<void> {
    await this._request('DELETE', `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}`, {
      options,
    });
  }

  /**
   * Moves a live call. With `summary` it is a smart transfer and the result
   * carries a `transfer_id`; a plain transfer returns `null`.
   * `POST /voice/accounts/{auth_id}/calls/{call_uuid}/transfer`
   */
  async transfer(
    callUuid: string,
    params: CallTransferParams = {},
    options?: RequestOptions,
  ): Promise<Transfer | null> {
    const res = await this._request(
      'POST',
      `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/transfer`,
      { body: params, options },
    );
    if (res.status === 204 || res.body === undefined) return null;
    return unwrap<Transfer>(res);
  }

  /** Reads text aloud into a live call. `POST /voice/accounts/{auth_id}/calls/{call_uuid}/speak` */
  async speak(callUuid: string, params: CallSpeakParams, options?: RequestOptions): Promise<void> {
    await this._request(
      'POST',
      `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/speak`,
      {
        body: params,
        options,
      },
    );
  }

  /** Plays audio into a live call. `POST /voice/accounts/{auth_id}/calls/{call_uuid}/play` */
  async play(callUuid: string, params: CallPlayParams, options?: RequestOptions): Promise<void> {
    await this._request('POST', `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/play`, {
      body: params,
      options,
    });
  }

  /** Sends keypad tones into a live call. `POST /voice/accounts/{auth_id}/calls/{call_uuid}/dtmf` */
  async sendDtmf(
    callUuid: string,
    params: CallSendDtmfParams,
    options?: RequestOptions,
  ): Promise<void> {
    await this._request('POST', `/voice/accounts/${this._authId}/calls${path`/${callUuid}`}/dtmf`, {
      body: params,
      options,
    });
  }
}
