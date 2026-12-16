import { createHash, createHmac, randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import vector from './fixtures/webhook-vector.json';
import { Webhooks, webhooks } from '../src/webhooks/index.js';
import { hmacSha256, sha256, toHex, timingSafeEqual } from '../src/webhooks/hmac.js';
import { TryVoxError, WebhookVerificationError } from '../src/errors.js';

const NOW = Number(vector.timestamp);
const headers = {
  'X-TryVox-Timestamp': vector.timestamp,
  'X-TryVox-Signature': vector.signature_header,
  'X-TryVox-Event': vector.event_header,
};

describe('HMAC-SHA256', () => {
  it('matches node:crypto for random keys and messages of every block boundary', () => {
    for (const len of [0, 1, 55, 56, 63, 64, 65, 119, 120, 127, 128, 1000, 70_000]) {
      const msg = randomBytes(len);
      expect(toHex(sha256(msg))).toBe(createHash('sha256').update(msg).digest('hex'));
      for (const keyLen of [0, 16, 64, 65, 200]) {
        const key = randomBytes(keyLen);
        expect(toHex(hmacSha256(key, msg))).toBe(
          createHmac('sha256', key).update(msg).digest('hex'),
        );
      }
    }
  });

  it('compares strings without short-circuiting on content', () => {
    expect(timingSafeEqual('abc', 'abc')).toBe(true);
    expect(timingSafeEqual('abc', 'abd')).toBe(false);
    expect(timingSafeEqual('abc', 'abcd')).toBe(false);
  });
});

describe('shared test vector (identical in tryvox-go, tryvox-node and tryvox-python)', () => {
  it('produces the expected signature', () => {
    const signed = webhooks.sign(vector.body, vector.secret, NOW);
    expect(signed['X-TryVox-Signature']).toBe(vector.signature_header);
    expect(signed['X-TryVox-Timestamp']).toBe(vector.timestamp);
  });

  it('verifies a string body', () => {
    expect(() => webhooks.verify(vector.body, headers, vector.secret, { now: NOW })).not.toThrow();
  });

  it('verifies a Buffer, Uint8Array, ArrayBuffer and DataView body', () => {
    const buf = Buffer.from(vector.body);
    const u8 = new TextEncoder().encode(vector.body);
    for (const body of [buf, u8, u8.buffer.slice(0), new DataView(u8.buffer.slice(0))]) {
      expect(() => webhooks.verify(body, headers, vector.secret, { now: NOW })).not.toThrow();
    }
  });

  it('verifies with Node-style lower-case headers and array values', () => {
    const nodeHeaders = {
      'x-tryvox-timestamp': [vector.timestamp],
      'x-tryvox-signature': vector.signature_header,
    };
    expect(() =>
      webhooks.verify(vector.body, nodeHeaders, vector.secret, { now: NOW }),
    ).not.toThrow();
  });

  it('verifies with a Fetch Headers object and an iterable of pairs', () => {
    const h = new Headers(headers);
    expect(() => webhooks.verify(vector.body, h, vector.secret, { now: NOW })).not.toThrow();
    const pairs: Array<[string, string]> = Object.entries(headers);
    expect(() => webhooks.verify(vector.body, pairs, vector.secret, { now: NOW })).not.toThrow();
  });

  it('verifies the legacy X-Webhook-Signature header', () => {
    const legacy = { 'X-Webhook-Signature': vector.legacy_signature_header };
    expect(() => webhooks.verify(vector.body, legacy, vector.secret, { now: NOW })).not.toThrow();
  });
});

describe('verify rejects', () => {
  const expectReject = (fn: () => void, message: RegExp) => {
    expect(fn).toThrow(WebhookVerificationError);
    expect(fn).toThrow(message);
  };

  it('a tampered body', () => {
    expectReject(
      () =>
        webhooks.verify(vector.body.replace('125', '126'), headers, vector.secret, { now: NOW }),
      /does not match/,
    );
  });

  it('the wrong secret', () => {
    expectReject(
      () => webhooks.verify(vector.body, headers, 'nope', { now: NOW }),
      /does not match/,
    );
  });

  it('a timestamp outside the tolerance, either side', () => {
    expectReject(
      () => webhooks.verify(vector.body, headers, vector.secret, { now: NOW + 301 }),
      /tolerance/,
    );
    expectReject(
      () => webhooks.verify(vector.body, headers, vector.secret, { now: NOW - 301 }),
      /tolerance/,
    );
    expect(() =>
      webhooks.verify(vector.body, headers, vector.secret, { now: NOW + 300 }),
    ).not.toThrow();
  });

  it('honours a custom tolerance given as a number', () => {
    const realNow = Math.floor(Date.now() / 1000);
    const signed = webhooks.sign(vector.body, vector.secret, realNow - 100);
    expect(() => webhooks.verify(vector.body, signed, vector.secret, 50)).toThrow(/tolerance/);
    expect(() => webhooks.verify(vector.body, signed, vector.secret, 200)).not.toThrow();
  });

  it('a timestamp header that disagrees with t=', () => {
    expectReject(
      () =>
        webhooks.verify(
          vector.body,
          { ...headers, 'X-TryVox-Timestamp': String(NOW + 1) },
          vector.secret,
          { now: NOW },
        ),
      /does not match X-TryVox-Timestamp/,
    );
  });

  it('missing signature headers', () => {
    expectReject(
      () => webhooks.verify(vector.body, {}, vector.secret, { now: NOW }),
      /Missing X-TryVox-Signature/,
    );
  });

  it('a signature header with no v1', () => {
    expectReject(
      () =>
        webhooks.verify(
          vector.body,
          { ...headers, 'X-TryVox-Signature': `t=${NOW}` },
          vector.secret,
          {
            now: NOW,
          },
        ),
      /no v1/,
    );
  });

  it('a wrong legacy signature', () => {
    expectReject(
      () => webhooks.verify(vector.body, { 'X-Webhook-Signature': 'sha256=00' }, vector.secret),
      /does not match/,
    );
  });

  it('parsed JSON instead of the raw body', () => {
    expect(() =>
      webhooks.verify(JSON.parse(vector.body), headers, vector.secret, { now: NOW }),
    ).toThrow(/raw request body/);
  });

  it('a call with no secret anywhere', () => {
    expect(() => webhooks.verify(vector.body, headers)).toThrow(TryVoxError);
  });
});

describe('verify accepts', () => {
  it('any matching v1 among several (secret rotation) and ignores unknown keys', () => {
    const header = `t=${NOW},v0=abc,v1=${'0'.repeat(64)},v1=${vector.expected_v1}`;
    expect(() =>
      webhooks.verify(vector.body, { ...headers, 'X-TryVox-Signature': header }, vector.secret, {
        now: NOW,
      }),
    ).not.toThrow();
  });

  it('a default secret set on the instance', () => {
    const w = new Webhooks(vector.secret);
    expect(() => w.verify(vector.body, headers, undefined, { now: NOW })).not.toThrow();
  });
});

describe('constructEvent', () => {
  it('names call.ended from the header although the body says Hangup', () => {
    const event = webhooks.constructEvent(
      vector.body,
      { ...headers, 'X-TryVox-Delivery': 'dlv_1', 'X-TryVox-Delivery-Attempt': '2' },
      vector.secret,
      { now: NOW },
    );
    expect(event.type).toBe('call.ended');
    if (event.type !== 'call.ended') throw new Error('narrowing');
    expect(event.data.callUuid).toBe('c7a34e6f-9d1b-4c8e-a5f2-3b9d7e8c1a4f');
    expect(event.data.accountId).toBe('TJab12cd34');
    expect(event.data.event).toBe('Hangup');
    expect(event.data.billsec).toBe(120);
    expect(event.raw.AccountId).toBe('TJab12cd34');
    expect(event.deliveryId).toBe('dlv_1');
    expect(event.deliveryAttempt).toBe(2);
    expect(event.eventHeader).toBe('call.ended');
  });

  it('maps per-call status payloads by header, then by body', () => {
    const w = new Webhooks('s');
    const make = (body: object, extra: Record<string, string> = {}) => {
      const raw = JSON.stringify(body);
      return w.constructEvent(raw, { ...w.sign(raw), ...extra });
    };
    expect(make({ Event: 'Ring', Status: 'ringing' }).type).toBe('call.ringing');
    expect(make({ Event: 'Status', Status: 'answered' }).type).toBe('call.answered');
    expect(make({ Event: 'Status', Status: 'hangup' }).type).toBe('call.hangup');
    expect(make({ Event: 'Hangup', Status: 'completed' }).type).toBe('call.hangup');
    expect(make({ Event: 'Status' }, { 'X-TryVox-Event': 'call.answered' }).type).toBe(
      'call.answered',
    );
    const dial = make({
      Event: 'DialAction',
      DialStatus: 'failed',
      DialFailureReason: 'no_owned_caller_id',
      BridgeUUID: 'b1',
      SIPCallID: 'sip-1',
      MOS: 4.2,
    });
    expect(dial.type).toBe('dial.action');
    expect(dial.data).toMatchObject({
      dialStatus: 'failed',
      dialFailureReason: 'no_owned_caller_id',
      bridgeUuid: 'b1',
      sipCallId: 'sip-1',
      mos: 4.2,
    });
    expect(make({ hello: 'world' }).type).toBe('unknown');
  });

  it('camel-cases the snake_case recording.completed payload', () => {
    const w = new Webhooks('s');
    const raw = JSON.stringify({
      event: 'recording.completed',
      recording_id: 'r1',
      call_uuid: 'c1',
      account_id: 'TJ1',
      source: 'api',
      format: 'wav',
      content_type: 'audio/wav',
      duration_ms: 1200,
      file_size: 9000,
      from: '+1',
      to: '+2',
      created_at: '2026-01-01T00:00:00Z',
      stream_url: 'https://api.tryvox.io/v1/account/TJ1/recordings/r1/stream',
    });
    const event = w.constructEvent(raw, {
      ...w.sign(raw),
      'x-tryvox-event': 'recording.completed',
    });
    expect(event.type).toBe('recording.completed');
    if (event.type !== 'recording.completed') throw new Error('narrowing');
    expect(event.data.recordingId).toBe('r1');
    expect(event.data.durationMs).toBe(1200);
    expect(event.data.streamUrl).toContain('/stream');
    expect(event.raw.recording_id).toBe('r1');
  });

  it('works with a Fetch Request', async () => {
    const request = new Request('https://example.com/hook', {
      method: 'POST',
      headers,
      body: vector.body,
    });
    const event = await webhooks.constructEventFromRequest(request, vector.secret, { now: NOW });
    expect(event.type).toBe('call.ended');
  });

  it('rejects invalid JSON after a valid signature', () => {
    const w = new Webhooks('s');
    expect(() => w.constructEvent('not json', w.sign('not json'))).toThrow(/not valid JSON/);
  });
});
