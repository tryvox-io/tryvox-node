/**
 * One test per v0.1 operation: HTTP method, path, query, body, auth and how
 * the response is unwrapped.
 */
import { describe, expect, it } from 'vitest';
import type { TryVox } from '../src/index.js';
import { AUTH_ID, AUTH_TOKEN, makeClient, mockFetch } from './helpers.js';
import type { MockReply } from './helpers.js';

const BASE = 'https://api.tryvox.io/v1';
const E164 = '+918045671234';
const E164_ENC = '%2B918045671234';

interface Case {
  op: string;
  call: (c: TryVox) => Promise<unknown>;
  method: string;
  path: string;
  query?: Record<string, string>;
  body?: unknown;
  reply: MockReply;
  expected: unknown;
}

const call = { request_uuid: 'c1', status: 'queued' };
const num = { id: 'n1', e164: E164 };
const app = { id: 'a1', name: 'IVR' };
const integ = { id: 'i1', provider: 'vapi' };
const binding = { id: 'b1', tryvox_e164: E164 };
const aiCall = { conversation_id: 'conv1', status: 'initiated' };
const settings = { failover_message: null, editable: true };
const meta = { page: 1, per_page: 20, total: 1 };

const cases: Case[] = [
  // calls
  {
    op: 'calls.create',
    call: (c) => c.calls.create({ from: E164, to: '+919812345678', answer_url: 'https://e.com/a' }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls`,
    body: { from: E164, to: '+919812345678', answer_url: 'https://e.com/a' },
    reply: { status: 201, body: { data: call } },
    expected: call,
  },
  {
    op: 'calls.list',
    call: (c) => c.calls.list({ status: 'answered', direction: 'outbound' }),
    method: 'GET',
    path: `/voice/accounts/${AUTH_ID}/calls`,
    query: { status: 'answered', direction: 'outbound' },
    reply: { body: { data: [call] } },
    expected: [call],
  },
  {
    op: 'calls.get',
    call: (c) => c.calls.get('c1'),
    method: 'GET',
    path: `/voice/accounts/${AUTH_ID}/calls/c1`,
    reply: { body: { data: call } },
    expected: call,
  },
  {
    op: 'calls.hangup',
    call: (c) => c.calls.hangup('c1'),
    method: 'DELETE',
    path: `/voice/accounts/${AUTH_ID}/calls/c1`,
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.transfer (smart, 200)',
    call: (c) => c.calls.transfer('c1', { destinations: [E164], summary: 'Caller wants a refund' }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/transfer`,
    body: { destinations: [E164], summary: 'Caller wants a refund' },
    reply: { body: { data: { transfer_id: 't1' } } },
    expected: { transfer_id: 't1' },
  },
  {
    op: 'calls.transfer (plain, 204)',
    call: (c) => c.calls.transfer('c1', { destinations: [E164] }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/transfer`,
    body: { destinations: [E164] },
    reply: { status: 204 },
    expected: null,
  },
  {
    op: 'calls.record.start',
    call: (c) => c.calls.record.start('c1', { file_format: 'mp3', time_limit: 60 }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/record`,
    body: { file_format: 'mp3', time_limit: 60 },
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.record.start (no params sends {})',
    call: (c) => c.calls.record.start('c1'),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/record`,
    body: {},
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.record.stop',
    call: (c) => c.calls.record.stop('c1'),
    method: 'DELETE',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/record`,
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.speak',
    call: (c) => c.calls.speak('c1', { text: 'Hello', language: 'en-IN' }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/speak`,
    body: { text: 'Hello', language: 'en-IN' },
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.play',
    call: (c) => c.calls.play('c1', { urls: ['https://e.com/a.mp3'], loop: true }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/play`,
    body: { urls: ['https://e.com/a.mp3'], loop: true },
    reply: { status: 204 },
    expected: undefined,
  },
  {
    op: 'calls.sendDtmf',
    call: (c) => c.calls.sendDtmf('c1', { digits: '12#', leg: 'bleg' }),
    method: 'POST',
    path: `/voice/accounts/${AUTH_ID}/calls/c1/dtmf`,
    body: { digits: '12#', leg: 'bleg' },
    reply: { status: 204 },
    expected: undefined,
  },
  // numbers
  {
    op: 'numbers.search',
    call: async (c) =>
      (await c.numbers.search({ country: 'IN', city: 'Bengaluru', per_page: 10 })).data,
    method: 'GET',
    path: `/account/${AUTH_ID}/inventory/numbers`,
    query: { country: 'IN', city: 'Bengaluru', per_page: '10' },
    reply: { body: { data: [num], meta: { page: 1, per_page: 10, has_more: false } } },
    expected: [num],
  },
  {
    op: 'numbers.buy',
    call: (c) => c.numbers.buy({ e164: E164, plan_code: 'PAY_AS_YOU_GO' }),
    method: 'POST',
    path: `/account/${AUTH_ID}/numbers/purchase-from-inventory`,
    body: { e164: E164, plan_code: 'PAY_AS_YOU_GO' },
    reply: { status: 201, body: { data: num } },
    expected: num,
  },
  {
    op: 'numbers.list',
    call: async (c) => (await c.numbers.list({ status: 'active' })).data,
    method: 'GET',
    path: `/account/${AUTH_ID}/numbers`,
    query: { status: 'active' },
    reply: { body: { data: [num], meta } },
    expected: [num],
  },
  {
    op: 'numbers.get',
    call: (c) => c.numbers.get(E164),
    method: 'GET',
    path: `/account/${AUTH_ID}/numbers/${E164_ENC}`,
    reply: { body: { data: num } },
    expected: num,
  },
  {
    op: 'numbers.assignApplication',
    call: (c) => c.numbers.assignApplication(E164, { application_id: 'a1' }),
    method: 'POST',
    path: `/account/${AUTH_ID}/numbers/${E164_ENC}/application`,
    body: { application_id: 'a1' },
    reply: { body: { data: num } },
    expected: num,
  },
  // applications
  {
    op: 'applications.list',
    call: async (c) => (await c.applications.list({ per_page: 50 })).data,
    method: 'GET',
    path: '/voice/applications',
    query: { per_page: '50' },
    reply: { body: { data: [app], meta } },
    expected: [app],
  },
  {
    op: 'applications.create',
    call: (c) => c.applications.create({ name: 'IVR', answer_url: 'https://e.com/a' }),
    method: 'POST',
    path: '/voice/applications',
    body: { name: 'IVR', answer_url: 'https://e.com/a' },
    reply: { status: 201, body: { data: app } },
    expected: app,
  },
  {
    op: 'applications.get',
    call: (c) => c.applications.get('a1'),
    method: 'GET',
    path: '/voice/applications/a1',
    reply: { body: { data: app } },
    expected: app,
  },
  {
    op: 'applications.update',
    call: (c) => c.applications.update('a1', { recording: false }),
    method: 'PATCH',
    path: '/voice/applications/a1',
    body: { recording: false },
    reply: { body: { data: app } },
    expected: app,
  },
  {
    op: 'applications.delete',
    call: (c) => c.applications.delete('a1'),
    method: 'DELETE',
    path: '/voice/applications/a1',
    reply: { status: 204 },
    expected: undefined,
  },
  // AI
  {
    op: 'aiProviders.list (bare object)',
    call: (c) => c.aiProviders.list(),
    method: 'GET',
    path: '/ai/providers',
    reply: { body: { providers: ['vapi', 'elevenlabs'] } },
    expected: ['vapi', 'elevenlabs'],
  },
  {
    op: 'aiIntegrations.list',
    call: (c) => c.aiIntegrations.list(),
    method: 'GET',
    path: '/ai/integrations',
    reply: { body: { data: [integ] } },
    expected: [integ],
  },
  {
    op: 'aiIntegrations.create',
    call: (c) => c.aiIntegrations.create({ provider: 'vapi', name: 'Vapi', api_key: 'k' }),
    method: 'POST',
    path: '/ai/integrations',
    body: { provider: 'vapi', name: 'Vapi', api_key: 'k' },
    reply: { status: 201, body: { data: integ } },
    expected: integ,
  },
  {
    op: 'aiIntegrations.get',
    call: (c) => c.aiIntegrations.get('i1'),
    method: 'GET',
    path: '/ai/integrations/i1',
    reply: { body: { data: integ } },
    expected: integ,
  },
  {
    op: 'aiIntegrations.update',
    call: (c) => c.aiIntegrations.update('i1', { status: 'disabled' }),
    method: 'PATCH',
    path: '/ai/integrations/i1',
    body: { status: 'disabled' },
    reply: { body: { data: integ } },
    expected: integ,
  },
  {
    op: 'aiIntegrations.bindings.list',
    call: (c) => c.aiIntegrations.bindings.list('i1'),
    method: 'GET',
    path: '/ai/integrations/i1/bindings',
    reply: { body: { data: [binding] } },
    expected: [binding],
  },
  {
    op: 'aiIntegrations.bindings.create',
    call: (c) =>
      c.aiIntegrations.bindings.create('i1', { tryvox_e164: E164, provider_agent_id: 'ag1' }),
    method: 'POST',
    path: '/ai/integrations/i1/bindings',
    body: { tryvox_e164: E164, provider_agent_id: 'ag1' },
    reply: { status: 201, body: { data: binding } },
    expected: binding,
  },
  {
    op: 'aiIntegrations.bindings.update',
    call: (c) => c.aiIntegrations.bindings.update('b1', { is_preferred_outbound: true }),
    method: 'PATCH',
    path: '/ai/bindings/b1',
    body: { is_preferred_outbound: true },
    reply: { body: { data: binding } },
    expected: binding,
  },
  {
    op: 'aiIntegrations.bindings.delete (204)',
    call: (c) => c.aiIntegrations.bindings.delete('b1'),
    method: 'DELETE',
    path: '/ai/bindings/b1',
    reply: { status: 204 },
    expected: { deleted: true, orphaned: false },
  },
  {
    op: 'aiIntegrations.bindings.delete (200 orphaned)',
    call: (c) => c.aiIntegrations.bindings.delete('b1'),
    method: 'DELETE',
    path: '/ai/bindings/b1',
    reply: {
      body: { data: { deleted: true, orphaned: true, warning: 'remove it at the provider' } },
    },
    expected: { deleted: true, orphaned: true, warning: 'remove it at the provider' },
  },
  {
    op: 'aiCalls.create (bare object)',
    call: (c) =>
      c.aiCalls.create('i1', { to: '+919812345678', dynamic_variables: { name: 'Asha' } }),
    method: 'POST',
    path: '/ai/integrations/i1/calls',
    body: { to: '+919812345678', dynamic_variables: { name: 'Asha' } },
    reply: { status: 201, body: aiCall },
    expected: aiCall,
  },
  {
    op: 'aiCalls.list (double-wrapped, cursor)',
    call: async (c) => {
      const page = await c.aiCalls.list({ integration_id: 'i1', limit: 5 });
      return { data: page.data, next: page.nextCursor, more: page.hasNextPage() };
    },
    method: 'GET',
    path: '/ai/calls',
    query: { integration_id: 'i1', limit: '5' },
    reply: { body: { data: { data: [aiCall], next_cursor: 'cur2' } } },
    expected: { data: [aiCall], next: 'cur2', more: true },
  },
  {
    op: 'aiCalls.get (bare object)',
    call: (c) => c.aiCalls.get('conv1'),
    method: 'GET',
    path: '/ai/calls/conv1',
    reply: { body: aiCall },
    expected: aiCall,
  },
  // call records and recordings
  {
    op: 'cdrs.list',
    call: async (c) =>
      (await c.cdrs.list({ start_date: '2026-12-01', call_direction: 'inbound' })).data,
    method: 'GET',
    path: `/account/${AUTH_ID}/cdr`,
    query: { start_date: '2026-12-01', call_direction: 'inbound' },
    reply: { body: { data: [{ uuid: 'u1' }], meta } },
    expected: [{ uuid: 'u1' }],
  },
  {
    op: 'cdrs.get (data.cdr)',
    call: (c) => c.cdrs.get('u1'),
    method: 'GET',
    path: `/account/${AUTH_ID}/cdr/u1`,
    reply: { body: { data: { cdr: { uuid: 'u1' }, stream_cdrs: [] } } },
    expected: { cdr: { uuid: 'u1' }, stream_cdrs: [] },
  },
  {
    op: 'recordings.list',
    call: async (c) => (await c.recordings.list({ call_uuid: 'c1' })).data,
    method: 'GET',
    path: `/account/${AUTH_ID}/recordings`,
    query: { call_uuid: 'c1' },
    reply: { body: { data: [{ id: 'r1' }], meta } },
    expected: [{ id: 'r1' }],
  },
  {
    op: 'recordings.get',
    call: (c) => c.recordings.get('r1'),
    method: 'GET',
    path: `/account/${AUTH_ID}/recordings/r1`,
    reply: { body: { data: { id: 'r1' } } },
    expected: { id: 'r1' },
  },
  // settings
  {
    op: 'transferSettings.get',
    call: (c) => c.transferSettings.get(),
    method: 'GET',
    path: `/account/${AUTH_ID}/settings/transfer`,
    reply: { body: { data: settings } },
    expected: settings,
  },
  {
    op: 'transferSettings.update',
    call: (c) => c.transferSettings.update({ accept: 'auto', failover_message: null }),
    method: 'PUT',
    path: `/account/${AUTH_ID}/settings/transfer`,
    body: { accept: 'auto', failover_message: null },
    reply: { body: { data: settings } },
    expected: settings,
  },
];

describe('v0.1 operations', () => {
  it('covers all 38 operations', () => {
    const ops = new Set(cases.map((c) => c.op.split(' ')[0]));
    expect(ops.size).toBe(38);
  });

  for (const tc of cases) {
    it(tc.op, async () => {
      const { fetch, requests } = mockFetch(tc.reply);
      const client = makeClient(fetch);
      const result = await tc.call(client);
      expect(result).toEqual(tc.expected);

      expect(requests).toHaveLength(1);
      const req = requests[0]!;
      expect(req.method).toBe(tc.method);
      expect(req.url.origin + req.url.pathname).toBe(BASE + tc.path);
      expect(Object.fromEntries(req.url.searchParams)).toEqual(tc.query ?? {});
      expect(req.body).toEqual(tc.body);
      expect(req.headers.get('authorization')).toBe(
        `Basic ${Buffer.from(`${AUTH_ID}:${AUTH_TOKEN}`).toString('base64')}`,
      );
      expect(req.headers.get('user-agent')).toBe('tryvox-node/0.1.0');
      expect(req.headers.get('accept')).toBe('application/json');
      if (tc.body !== undefined) expect(req.headers.get('content-type')).toBe('application/json');
      else expect(req.headers.get('content-type')).toBeNull();
    });
  }
});

describe('envelope handling', () => {
  it('fails loudly when an enveloped endpoint returns no data envelope', async () => {
    const { fetch } = mockFetch({ body: { request_uuid: 'c1' } });
    await expect(makeClient(fetch).calls.get('c1')).rejects.toThrow(/\{"data": \.\.\.\} envelope/);
  });

  it('returns an empty list when the AI call list has a null page', async () => {
    const { fetch } = mockFetch({ body: { data: { data: null } } });
    const page = await makeClient(fetch).aiCalls.list();
    expect(page.data).toEqual([]);
    expect(page.hasNextPage()).toBe(false);
  });
});

describe('path parameters', () => {
  it('URL-encodes every path parameter', async () => {
    const { fetch, requests } = mockFetch({ body: { data: {} } });
    const client = makeClient(fetch);
    await client.applications.get('a/b?c#d');
    await client.calls.get('x y');
    expect(requests[0]!.url.pathname).toBe('/v1/voice/applications/a%2Fb%3Fc%23d');
    expect(requests[1]!.url.pathname).toBe(`/v1/voice/accounts/${AUTH_ID}/calls/x%20y`);
  });

  it('rejects an empty path parameter before sending', async () => {
    const { fetch, requests } = mockFetch({ body: { data: {} } });
    await expect(makeClient(fetch).calls.get('')).rejects.toThrow(TypeError);
    expect(requests).toHaveLength(0);
  });
});
