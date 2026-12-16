import type { RequestOptions } from '../core/http.js';
import { CursorPage, PagePromise } from '../core/pagination.js';
import type { Query } from '../core/pagination.js';
import { path } from '../core/utils.js';
import type {
  AiBinding,
  AiBindingCreateParams,
  AiBindingDeleteResult,
  AiBindingUpdateParams,
  AiCall,
  AiCallCreateParams,
  AiCallListItem,
  AiCallListParams,
  AiIntegration,
  AiIntegrationCreateParams,
  AiIntegrationUpdateParams,
  AiProviderName,
} from '../types.js';
import { APIResource, bare, unwrap } from './base.js';

/** Voice AI providers you can connect. */
export class AiProviders extends APIResource {
  /**
   * Lists the provider names you can connect, such as `vapi` or `elevenlabs`.
   * The API returns `{"providers": [...]}` (not wrapped in `data`); this
   * returns the array. `GET /ai/providers`
   */
  async list(options?: RequestOptions): Promise<AiProviderName[]> {
    const body = bare<{ providers: AiProviderName[] }>(
      await this._request('GET', '/ai/providers', { options }),
    );
    return body.providers ?? [];
  }
}

/** Numbers bound to a provider agent. */
export class AiBindings extends APIResource {
  /** Lists an integration's bound numbers. Not paginated. `GET /ai/integrations/{id}/bindings` */
  async list(integrationId: string, options?: RequestOptions): Promise<AiBinding[]> {
    return unwrap<AiBinding[]>(
      await this._request('GET', path`/ai/integrations/${integrationId}/bindings`, { options }),
    );
  }

  /**
   * Binds one of your numbers to a provider agent: inbound calls reach the
   * agent and it can call out from the number. `POST /ai/integrations/{id}/bindings`
   */
  async create(
    integrationId: string,
    params: AiBindingCreateParams,
    options?: RequestOptions,
  ): Promise<AiBinding> {
    return unwrap<AiBinding>(
      await this._request('POST', path`/ai/integrations/${integrationId}/bindings`, {
        body: params,
        options,
      }),
    );
  }

  /** Changes only the fields sent. `PATCH /ai/bindings/{id}` */
  async update(
    bindingId: string,
    params: AiBindingUpdateParams,
    options?: RequestOptions,
  ): Promise<AiBinding> {
    return unwrap<AiBinding>(
      await this._request('PATCH', path`/ai/bindings/${bindingId}`, { body: params, options }),
    );
  }

  /**
   * Unbinds a number. Resolves with `orphaned: true` when TryVox unbound it but
   * could not remove it at the provider; remove it in the provider's
   * dashboard then. `DELETE /ai/bindings/{id}`
   */
  async delete(bindingId: string, options?: RequestOptions): Promise<AiBindingDeleteResult> {
    const res = await this._request('DELETE', path`/ai/bindings/${bindingId}`, { options });
    if (res.status === 204 || res.body === undefined) return { deleted: true, orphaned: false };
    const body = res.body as { data?: { orphaned?: boolean; warning?: string } };
    const data = body?.data ?? {};
    const result: AiBindingDeleteResult = { deleted: true, orphaned: data.orphaned === true };
    if (typeof data.warning === 'string') result.warning = data.warning;
    return result;
  }
}

/** Connected voice AI providers. */
export class AiIntegrations extends APIResource {
  /** Numbers bound to the integration's agents. */
  readonly bindings: AiBindings = new AiBindings(this._http);

  /**
   * Lists integrations. Not paginated. `GET /ai/integrations`
   *
   * The results' `settings` and `webhook_url` are sensitive; do not log them.
   */
  async list(options?: RequestOptions): Promise<AiIntegration[]> {
    return unwrap<AiIntegration[]>(await this._request('GET', '/ai/integrations', { options }));
  }

  /** Connects a provider. The key is checked with the provider first. `POST /ai/integrations` */
  async create(
    params: AiIntegrationCreateParams,
    options?: RequestOptions,
  ): Promise<AiIntegration> {
    return unwrap<AiIntegration>(
      await this._request('POST', '/ai/integrations', { body: params, options }),
    );
  }

  /** Gets one integration. `GET /ai/integrations/{id}` */
  async get(id: string, options?: RequestOptions): Promise<AiIntegration> {
    return unwrap<AiIntegration>(
      await this._request('GET', path`/ai/integrations/${id}`, { options }),
    );
  }

  /** Changes only the fields sent. A new `api_key` is checked again. `PATCH /ai/integrations/{id}` */
  async update(
    id: string,
    params: AiIntegrationUpdateParams,
    options?: RequestOptions,
  ): Promise<AiIntegration> {
    return unwrap<AiIntegration>(
      await this._request('PATCH', path`/ai/integrations/${id}`, { body: params, options }),
    );
  }
}

/** Calls made or received by an AI agent integration. */
export class AiCalls extends APIResource {
  /**
   * Has the integration's agent call a number. A real phone rings; your wallet
   * and your AI provider both charge. `POST /ai/integrations/{id}/calls`
   *
   * The API returns the call unwrapped (no `data` envelope).
   */
  async create(
    integrationId: string,
    params: AiCallCreateParams,
    options?: RequestOptions,
  ): Promise<AiCall> {
    return bare<AiCall>(
      await this._request('POST', path`/ai/integrations/${integrationId}/calls`, {
        body: params,
        options,
      }),
    );
  }

  /**
   * Lists AI calls, newest first. Cursor-paged: the API wraps the page twice
   * (`data.data`, `data.next_cursor`); this hides that. `GET /ai/calls`
   */
  list(
    params: AiCallListParams = {},
    options?: RequestOptions,
  ): PagePromise<CursorPage<AiCallListItem>, AiCallListItem> {
    const fetchPage = async (query: Query): Promise<CursorPage<AiCallListItem>> => {
      const res = await this._request('GET', '/ai/calls', { query, options });
      const inner = unwrap<{ data?: AiCallListItem[] | null; next_cursor?: string }>(res);
      return new CursorPage(inner?.data ?? [], inner?.next_cursor, query, fetchPage);
    };
    return new PagePromise(() => fetchPage({ ...params }));
  }

  /** Gets one AI call. Returned unwrapped (no `data` envelope). `GET /ai/calls/{conversation_id}` */
  async get(conversationId: string, options?: RequestOptions): Promise<AiCall> {
    return bare<AiCall>(await this._request('GET', path`/ai/calls/${conversationId}`, { options }));
  }
}
