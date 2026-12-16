import { describe, expect, it } from 'vitest';
import { InternalServerError, RateLimitError, ConnectionError } from '../src/index.js';
import { backoffDelay, isRetryable } from '../src/core/http.js';
import { makeClient, mockFetch } from './helpers.js';

const ok = { body: { data: { request_uuid: 'c1' } } };
const fast = { 'Retry-After': '0' };
const createParams = { from: '+1', to: '+2', answer_url: 'https://e.com/a' };

describe('retry policy', () => {
  it('retries a GET on 502, 503 and 504, then succeeds', async () => {
    const { fetch, requests } = mockFetch(
      { status: 502, headers: fast },
      { status: 503, headers: fast },
      ok,
    );
    const call = await makeClient(fetch).calls.get('c1');
    expect(call).toEqual({ request_uuid: 'c1' });
    expect(requests).toHaveLength(3);
  });

  it('retries a DELETE on 504', async () => {
    const { fetch, requests } = mockFetch({ status: 504, headers: fast }, { status: 204 });
    await makeClient(fetch).calls.hangup('c1');
    expect(requests).toHaveLength(2);
  });

  it('retries a PUT on 503', async () => {
    const { fetch, requests } = mockFetch({ status: 503, headers: fast }, { body: { data: {} } });
    await makeClient(fetch).transferSettings.update({ accept: 'auto' });
    expect(requests).toHaveLength(2);
  });

  it('never retries a POST on a 5xx: calls.create cannot ring twice', async () => {
    for (const status of [500, 502, 503, 504]) {
      const { fetch, requests } = mockFetch({ status, headers: fast }, ok);
      const err = await makeClient(fetch)
        .calls.create(createParams)
        .catch((e: unknown) => e);
      expect(err).toBeInstanceOf(InternalServerError);
      expect(requests).toHaveLength(1);
    }
  });

  it('never retries a PATCH on a 5xx', async () => {
    const { fetch, requests } = mockFetch({ status: 503, headers: fast }, { body: { data: {} } });
    await expect(makeClient(fetch).applications.update('a1', { name: 'x' })).rejects.toBeInstanceOf(
      InternalServerError,
    );
    expect(requests).toHaveLength(1);
  });

  it('never retries a POST after a connection failure', async () => {
    const { fetch, requests } = mockFetch(new TypeError('socket hang up'), ok);
    await expect(makeClient(fetch).calls.create(createParams)).rejects.toBeInstanceOf(
      ConnectionError,
    );
    expect(requests).toHaveLength(1);
  });

  it('retries a GET after a connection failure', async () => {
    const { fetch, requests } = mockFetch(new TypeError('socket hang up'), ok);
    await makeClient(fetch).calls.get('c1');
    expect(requests).toHaveLength(2);
  });

  it('retries a POST on 429, which the API returns before doing anything', async () => {
    const { fetch, requests } = mockFetch({ status: 429, headers: fast }, { status: 201, ...ok });
    const call = await makeClient(fetch).calls.create(createParams);
    expect(call).toEqual({ request_uuid: 'c1' });
    expect(requests).toHaveLength(2);
    expect(requests[1]!.body).toEqual(createParams);
  });

  it('does not retry 500 on a GET (only 502, 503, 504)', async () => {
    const { fetch, requests } = mockFetch({ status: 500, headers: fast }, ok);
    await expect(makeClient(fetch).calls.get('c1')).rejects.toBeInstanceOf(InternalServerError);
    expect(requests).toHaveLength(1);
  });

  it('does not retry other 4xx', async () => {
    const { fetch, requests } = mockFetch({ status: 404 }, ok);
    await expect(makeClient(fetch).calls.get('c1')).rejects.toThrow();
    expect(requests).toHaveLength(1);
  });

  it('stops after maxRetries and throws the last error', async () => {
    const { fetch, requests } = mockFetch({ status: 429, headers: fast });
    await expect(makeClient(fetch, { maxRetries: 3 }).calls.get('c1')).rejects.toBeInstanceOf(
      RateLimitError,
    );
    expect(requests).toHaveLength(4);
  });

  it('lets a request override maxRetries', async () => {
    const { fetch, requests } = mockFetch({ status: 503, headers: fast });
    await expect(makeClient(fetch).calls.get('c1', { maxRetries: 0 })).rejects.toThrow();
    expect(requests).toHaveLength(1);
  });

  it('waits for Retry-After', async () => {
    const { fetch, requests } = mockFetch({ status: 503, headers: { 'Retry-After': '0.2' } }, ok);
    const start = Date.now();
    await makeClient(fetch).calls.get('c1');
    expect(Date.now() - start).toBeGreaterThanOrEqual(190);
    expect(requests).toHaveLength(2);
  });

  it('decides retryability by method and status', () => {
    expect(isRetryable('POST', { status: 429 })).toBe(true);
    expect(isRetryable('POST', { status: 503 })).toBe(false);
    expect(isRetryable('POST', {})).toBe(false);
    expect(isRetryable('PATCH', { status: 502 })).toBe(false);
    expect(isRetryable('GET', {})).toBe(true);
    expect(isRetryable('HEAD', { status: 504 })).toBe(true);
    expect(isRetryable('DELETE', { status: 503 })).toBe(true);
    expect(isRetryable('PUT', { status: 502 })).toBe(true);
    expect(isRetryable('GET', { status: 500 })).toBe(false);
  });

  it('backs off exponentially with jitter, capped at 8s', () => {
    expect(backoffDelay(0, () => 0)).toBe(500);
    expect(backoffDelay(1, () => 0)).toBe(1000);
    expect(backoffDelay(2, () => 0)).toBe(2000);
    expect(backoffDelay(3, () => 0)).toBe(4000);
    expect(backoffDelay(4, () => 0)).toBe(8000);
    expect(backoffDelay(10, () => 0)).toBe(8000);
    expect(backoffDelay(0, () => 1)).toBe(375);
  });
});
