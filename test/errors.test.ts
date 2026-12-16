import { describe, expect, it } from 'vitest';
import TryVox, {
  APIError,
  AuthenticationError,
  ConflictError,
  ConnectionError,
  InternalServerError,
  NotFoundError,
  PermissionDeniedError,
  RateLimitError,
  TimeoutError,
  TryVoxError,
  ValidationError,
} from '../src/index.js';
import { parseRetryAfter } from '../src/errors.js';
import { makeClient, mockFetch } from './helpers.js';

const errorBody = (code: string, message = 'nope') => ({
  error: { code, message, request_id: 'req_body' },
});

describe('HTTP errors map to classes', () => {
  const table: Array<[number, string, new (...args: never[]) => APIError]> = [
    [400, 'INVALID_REQUEST', ValidationError],
    [422, 'UNPROCESSABLE', ValidationError],
    [401, 'UNAUTHORIZED', AuthenticationError],
    [403, 'FORBIDDEN', PermissionDeniedError],
    [404, 'NOT_FOUND', NotFoundError],
    [409, 'ALREADY_ASSIGNED', ConflictError],
    [429, 'RATE_LIMITED', RateLimitError],
    [500, 'INTERNAL', InternalServerError],
    [501, 'NOT_IMPLEMENTED', InternalServerError],
    [502, 'BAD_GATEWAY', InternalServerError],
    [402, 'INSUFFICIENT_BALANCE', APIError],
    [410, 'GONE', APIError],
  ];

  for (const [status, code, cls] of table) {
    it(`${status} -> ${cls.name}`, async () => {
      const { fetch } = mockFetch({ status, body: errorBody(code) });
      const err = await makeClient(fetch, { maxRetries: 0 })
        .numbers.get('+1')
        .catch((e: unknown) => e);
      expect(err).toBeInstanceOf(cls);
      expect(err).toBeInstanceOf(APIError);
      expect(err).toBeInstanceOf(TryVoxError);
      expect(err).toBeInstanceOf(Error);
      const e = err as APIError;
      expect(e.status).toBe(status);
      expect(e.code).toBe(code);
      expect(e.requestId).toBe('req_body');
      expect(e.message).toBe(`${status} ${code}: nope`);
      expect(e.name).toBe(cls.name);
      expect(e.body).toEqual(errorBody(code));
    });
  }

  it('treats AI INVALID_BODY / BAD_REQUEST codes as validation errors', async () => {
    for (const code of ['INVALID_BODY', 'BAD_REQUEST']) {
      const { fetch } = mockFetch({ status: 409, body: errorBody(code) });
      const err = await makeClient(fetch)
        .aiCalls.create('i1', { to: '+1' })
        .catch((e: unknown) => e);
      expect(err).toBeInstanceOf(ValidationError);
    }
  });

  it('prefers the X-Request-ID header over the body', async () => {
    const { fetch } = mockFetch({
      status: 404,
      body: errorBody('NOT_FOUND'),
      headers: { 'X-Request-ID': 'req_header' },
    });
    const err = (await makeClient(fetch)
      .calls.get('c1')
      .catch((e: unknown) => e)) as APIError;
    expect(err.requestId).toBe('req_header');
  });

  it('carries field details', async () => {
    const body = {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'bad',
        details: [{ field: 'to', reason: 'invalid' }],
      },
    };
    const { fetch } = mockFetch({ status: 400, body });
    const err = (await makeClient(fetch)
      .calls.create({ from: '+1', to: 'x', answer_url: 'https://e' })
      .catch((e: unknown) => e)) as ValidationError;
    expect(err.details).toEqual([{ field: 'to', reason: 'invalid' }]);
  });

  it('tolerates a non-JSON error body', async () => {
    const { fetch } = mockFetch({
      status: 502,
      raw: '<html>Bad Gateway</html>',
      headers: { 'content-type': 'text/html' },
    });
    const err = (await makeClient(fetch, { maxRetries: 0 })
      .calls.get('c1')
      .catch((e: unknown) => e)) as APIError;
    expect(err).toBeInstanceOf(InternalServerError);
    expect(err.code).toBeUndefined();
    expect(err.body).toBe('<html>Bad Gateway</html>');
    expect(err.message).toContain('Bad Gateway');
  });

  it('tolerates an empty error body', async () => {
    const { fetch } = mockFetch({ status: 401 });
    const err = (await makeClient(fetch)
      .calls.get('c1')
      .catch((e: unknown) => e)) as APIError;
    expect(err).toBeInstanceOf(AuthenticationError);
    expect(err.message).toBe('401: Request failed with status 401');
  });

  it('reads Retry-After on a RateLimitError', async () => {
    const { fetch } = mockFetch({
      status: 429,
      body: errorBody('RATE_LIMITED'),
      headers: { 'Retry-After': '7' },
    });
    const err = (await makeClient(fetch, { maxRetries: 0 })
      .calls.create({ from: '+1', to: '+2', answer_url: 'https://e' })
      .catch((e: unknown) => e)) as RateLimitError;
    expect(err).toBeInstanceOf(RateLimitError);
    expect(err.retryAfter).toBe(7);
  });

  it('parses Retry-After dates and seconds', () => {
    expect(parseRetryAfter('3')).toBe(3);
    expect(parseRetryAfter('1.5')).toBe(1.5);
    expect(parseRetryAfter(new Date(10_000).toUTCString(), 4_000)).toBe(6);
    expect(parseRetryAfter('soon')).toBeUndefined();
    expect(parseRetryAfter(null)).toBeUndefined();
  });

  it('exposes every error class on the client class', () => {
    expect(TryVox.RateLimitError).toBe(RateLimitError);
    expect(TryVox.NotFoundError).toBe(NotFoundError);
    expect(TryVox.TryVoxError).toBe(TryVoxError);
    expect(TryVox.TimeoutError).toBe(TimeoutError);
    expect(TryVox.ConnectionError).toBe(ConnectionError);
  });

  it('does not match unrelated classes', () => {
    const e = new NotFoundError({ status: 404 });
    expect(e).not.toBeInstanceOf(RateLimitError);
    expect(e).not.toBeInstanceOf(ConnectionError);
    expect(new TimeoutError()).toBeInstanceOf(ConnectionError);
    expect(new Error('x')).not.toBeInstanceOf(TryVoxError);
    expect((null as unknown) instanceof TryVoxError).toBe(false);
  });
});

describe('connection errors', () => {
  it('wraps a network failure in ConnectionError with the cause', async () => {
    const cause = new TypeError('fetch failed');
    const { fetch } = mockFetch(cause);
    const err = (await makeClient(fetch, { maxRetries: 0 })
      .calls.get('c1')
      .catch((e: unknown) => e)) as ConnectionError;
    expect(err).toBeInstanceOf(ConnectionError);
    expect(err).not.toBeInstanceOf(TimeoutError);
    expect(err.cause).toBe(cause);
  });

  it('throws TimeoutError when no response arrives in time', async () => {
    const hanging = ((_url: string, init: RequestInit) =>
      new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () =>
          reject(new DOMException('aborted', 'AbortError')),
        );
      })) as unknown as typeof fetch;
    const err = await makeClient(hanging, { timeout: 20, maxRetries: 0 })
      .calls.get('c1')
      .catch((e: unknown) => e);
    expect(err).toBeInstanceOf(TimeoutError);
    expect((err as Error).message).toContain('20ms');
  });

  it('honours a caller AbortSignal without retrying', async () => {
    let calls = 0;
    const hanging = ((_url: string, init: RequestInit) => {
      calls++;
      return new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () =>
          reject(new DOMException('aborted', 'AbortError')),
        );
      });
    }) as unknown as typeof fetch;
    const controller = new AbortController();
    const p = makeClient(hanging)
      .calls.get('c1', { signal: controller.signal })
      .catch((e: unknown) => e);
    controller.abort();
    const err = await p;
    expect(err).toBeInstanceOf(ConnectionError);
    expect((err as Error).message).toMatch(/aborted/);
    expect(calls).toBe(1);
  });
});
