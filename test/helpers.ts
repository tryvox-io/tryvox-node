import { TryVox } from '../src/index.js';
import type { ClientOptions } from '../src/index.js';

export interface RecordedRequest {
  method: string;
  url: URL;
  headers: Headers;
  body: unknown;
}

export type MockReply =
  { status?: number; body?: unknown; headers?: Record<string, string>; raw?: string } | Error;

/**
 * A fetch stand-in that records every request and answers from a queue.
 * When the queue holds one reply, it is reused for every request.
 */
export function mockFetch(...replies: MockReply[]) {
  const requests: RecordedRequest[] = [];
  const queue = [...replies];
  const fetchImpl = async (input: string | URL | Request, init: RequestInit = {}) => {
    const body = typeof init.body === 'string' ? JSON.parse(init.body) : init.body;
    requests.push({
      method: init.method ?? 'GET',
      url: new URL(String(input)),
      headers: new Headers(init.headers),
      body,
    });
    const reply = queue.length > 1 ? queue.shift()! : queue[0];
    if (!reply) throw new Error('mockFetch: no reply queued');
    if (reply instanceof Error) throw reply;
    const status = reply.status ?? 200;
    const text =
      reply.raw !== undefined
        ? reply.raw
        : reply.body === undefined
          ? null
          : JSON.stringify(reply.body);
    const headers = new Headers(reply.headers);
    if (text !== null && reply.raw === undefined && !headers.has('content-type')) {
      headers.set('content-type', 'application/json');
    }
    return new Response(status === 204 ? null : text, { status, headers });
  };
  return { fetch: fetchImpl as unknown as typeof fetch, requests };
}

export const AUTH_ID = 'TJab12cd34';
export const AUTH_TOKEN = 'secret-token';

export function makeClient(fetchImpl: typeof fetch, options: ClientOptions = {}) {
  return new TryVox({
    authId: AUTH_ID,
    authToken: AUTH_TOKEN,
    fetch: fetchImpl,
    ...options,
  });
}
