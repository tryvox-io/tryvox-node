import { inspect } from 'node:util';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TryVox, { TryVoxError, VERSION, VoxML, Webhooks, webhooks } from '../src/index.js';
import { AUTH_ID, AUTH_TOKEN, makeClient, mockFetch } from './helpers.js';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('client construction', () => {
  it('reads credentials from TRYVOX_AUTH_ID / TRYVOX_AUTH_TOKEN', async () => {
    vi.stubEnv('TRYVOX_AUTH_ID', 'TJenv');
    vi.stubEnv('TRYVOX_AUTH_TOKEN', 'envtoken');
    const { fetch, requests } = mockFetch({ body: { data: [] } });
    const client = new TryVox({ fetch });
    expect(client.authId).toBe('TJenv');
    await client.calls.list();
    expect(requests[0]!.url.pathname).toBe('/v1/voice/accounts/TJenv/calls');
    expect(requests[0]!.headers.get('authorization')).toBe(
      `Basic ${Buffer.from('TJenv:envtoken').toString('base64')}`,
    );
  });

  it('prefers explicit options over the environment', () => {
    vi.stubEnv('TRYVOX_AUTH_ID', 'TJenv');
    vi.stubEnv('TRYVOX_AUTH_TOKEN', 'envtoken');
    expect(new TryVox({ authId: 'TJopt', authToken: 't' }).authId).toBe('TJopt');
  });

  it('throws a helpful error without credentials', () => {
    vi.stubEnv('TRYVOX_AUTH_ID', '');
    vi.stubEnv('TRYVOX_AUTH_TOKEN', '');
    expect(() => new TryVox()).toThrow(TryVoxError);
    expect(() => new TryVox()).toThrow(/TRYVOX_AUTH_ID/);
  });

  it('uses a custom base URL, default headers and per-request headers', async () => {
    const { fetch, requests } = mockFetch({ body: { data: [] } });
    const client = makeClient(fetch, {
      baseURL: 'https://staging.example.com/v1/',
      defaultHeaders: { 'X-Team': 'voice' },
    });
    await client.calls.list({}, { headers: { 'X-Trace': 'abc' } });
    expect(requests[0]!.url.href).toBe(
      `https://staging.example.com/v1/voice/accounts/${AUTH_ID}/calls`,
    );
    expect(requests[0]!.headers.get('x-team')).toBe('voice');
    expect(requests[0]!.headers.get('x-trace')).toBe('abc');
  });

  it('drops undefined and null query values', async () => {
    const { fetch, requests } = mockFetch({ body: { data: [] } });
    await makeClient(fetch).calls.list({
      status: undefined,
      direction: null as never,
      to_number: '+1',
    });
    expect(requests[0]!.url.search).toBe('?to_number=%2B1');
  });

  it('URL-encodes the Auth ID', async () => {
    const { fetch, requests } = mockFetch({ body: { data: [] } });
    await new TryVox({ authId: 'a/b', authToken: 't', fetch }).calls.list();
    expect(requests[0]!.url.pathname).toBe('/v1/voice/accounts/a%2Fb/calls');
  });

  it('keeps the token out of inspect and JSON', () => {
    const client = makeClient(mockFetch({ body: {} }).fetch);
    expect(inspect(client)).not.toContain(AUTH_TOKEN);
    expect(JSON.stringify(client)).not.toContain(AUTH_TOKEN);
    expect(inspect(client)).toContain(AUTH_ID);
  });

  it('logs only method, path, status and request ID', async () => {
    const lines: string[] = [];
    const { fetch } = mockFetch({
      status: 201,
      body: { data: { request_uuid: 'c1' } },
      headers: { 'X-Request-ID': 'req_1' },
    });
    const client = makeClient(fetch, { logger: { debug: (m: string) => lines.push(m) } });
    await client.aiIntegrations.create({
      provider: 'vapi',
      name: 'n',
      api_key: 'super-secret-key',
    });
    expect(lines).toEqual(['[tryvox] POST /ai/integrations -> 201 (request_id req_1)']);
    expect(lines.join()).not.toContain('super-secret-key');
    expect(lines.join()).not.toContain(AUTH_TOKEN);
  });

  it('exposes VERSION, VoxML and Webhooks', () => {
    expect(VERSION).toBe('0.1.0');
    expect(TryVox.VERSION).toBe('0.1.0');
    expect(TryVox.VoxML).toBe(VoxML);
    expect(TryVox.Webhooks).toBe(Webhooks);
    expect(webhooks).toBeInstanceOf(Webhooks);
  });

  it('passes the client webhookSecret to client.webhooks', () => {
    const client = makeClient(mockFetch({ body: {} }).fetch, { webhookSecret: 'whsec' });
    const body = '{"Event":"Ring"}';
    const headers = new Webhooks('whsec').sign(body);
    expect(client.webhooks.constructEvent(body, headers).type).toBe('call.ringing');
  });
});

describe('URL helpers', () => {
  const client = makeClient(mockFetch({ body: {} }).fetch);

  it('resolves a CDR recording_url without doubling /v1', () => {
    const path = `/v1/account/${AUTH_ID}/recordings/r1/stream`;
    expect(client.cdrs.recordingUrl({ recording_url: path })).toBe(`https://api.tryvox.io${path}`);
    expect(client.resolveUrl(path)).toBe(`https://api.tryvox.io${path}`);
    expect(client.cdrs.recordingUrl({})).toBeUndefined();
    expect(client.cdrs.recordingUrl({ recording_url: '' })).toBeUndefined();
  });

  it('joins a path without the prefix onto the base URL', () => {
    expect(client.resolveUrl('/ai/calls')).toBe('https://api.tryvox.io/v1/ai/calls');
    expect(client.resolveUrl('ai/calls')).toBe('https://api.tryvox.io/v1/ai/calls');
  });

  it('passes absolute URLs through', () => {
    expect(client.resolveUrl('https://cdn.example.com/a.wav')).toBe(
      'https://cdn.example.com/a.wav',
    );
  });

  it('respects a custom base URL', () => {
    const c = makeClient(mockFetch({ body: {} }).fetch, { baseURL: 'http://localhost:8080/v1' });
    expect(c.resolveUrl('/v1/x')).toBe('http://localhost:8080/v1/x');
    const root = makeClient(mockFetch({ body: {} }).fetch, { baseURL: 'http://localhost:8080' });
    expect(root.resolveUrl('/v1/x')).toBe('http://localhost:8080/v1/x');
  });

  it('exposes auth headers for fetching returned URLs', () => {
    expect(client.authHeaders().Authorization).toMatch(/^Basic /);
  });
});
