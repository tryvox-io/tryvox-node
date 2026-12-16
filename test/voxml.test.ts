import { describe, expect, it } from 'vitest';
import examples from './fixtures/voxml-docs-examples.json';
import { VoxML, VoxMLValidationError, validateVoxML } from '../src/voxml.js';
import { TryVoxError } from '../src/errors.js';

describe('VoxML builder', () => {
  it('builds every verb with the documented wire fields', () => {
    const doc = new VoxML()
      .say('Welcome to TryVox.', { voice: 'en-US-Wavenet-D', language: 'en-US', loop: 2 })
      .play('https://example.com/hold.mp3', { loop: 3 })
      .gather({
        action_url: 'https://example.com/menu',
        num_digits: 1,
        timeout: 5,
        finish_on_key: '#',
        say: 'Press 1 for sales.',
      })
      .gather({ action_url: 'https://example.com/menu', play: 'https://example.com/prompt.mp3' })
      .dial('+919876543210', { timeout: 20, caller_id: '+911234567890' })
      .dial({ sip: [{ uri: 'sip:agent@sip.example.com' }], client: [{ name: 'agent-1' }] })
      .record({ max_length: 120, play_beep: false, action_url: 'https://example.com/vm' })
      .stream('wss://voice.example.com/calls', {
        track: 'both_tracks',
        parameters: { agent_id: 'a1' },
        dtmf: true,
        playback_events: true,
      })
      .conference('team-meeting')
      .redirect('https://example.com/next', { method: 'GET' })
      .pause(2)
      .pause()
      .hangup('busy')
      .reject()
      .toJSON();

    expect(doc).toEqual({
      voxml_version: '1.0',
      instructions: [
        {
          verb: 'Say',
          text: 'Welcome to TryVox.',
          voice: 'en-US-Wavenet-D',
          language: 'en-US',
          loop: 2,
        },
        { verb: 'Play', url: 'https://example.com/hold.mp3', loop: 3 },
        {
          verb: 'Gather',
          action_url: 'https://example.com/menu',
          num_digits: 1,
          timeout: 5,
          finish_on_key: '#',
          say: { text: 'Press 1 for sales.' },
        },
        {
          verb: 'Gather',
          action_url: 'https://example.com/menu',
          play: { url: 'https://example.com/prompt.mp3' },
        },
        {
          verb: 'Dial',
          numbers: [{ number: '+919876543210' }],
          timeout: 20,
          caller_id: '+911234567890',
        },
        {
          verb: 'Dial',
          sip: [{ uri: 'sip:agent@sip.example.com' }],
          client: [{ name: 'agent-1' }],
        },
        { verb: 'Record', max_length: 120, play_beep: false, action_url: 'https://example.com/vm' },
        {
          verb: 'Stream',
          url: 'wss://voice.example.com/calls',
          track: 'both_tracks',
          parameters: { agent_id: 'a1' },
          dtmf: true,
          playback_events: true,
        },
        { verb: 'Conference', name: 'team-meeting' },
        { verb: 'Redirect', url: 'https://example.com/next', method: 'GET' },
        { verb: 'Pause', length: 2 },
        { verb: 'Pause' },
        { verb: 'Hangup', reason: 'busy' },
        { verb: 'Reject' },
      ],
    });
  });

  it('reproduces the docs Gather example exactly', () => {
    const doc = new VoxML().gather({
      input: 'dtmf',
      action_url: 'https://example.com/handle-input',
      num_digits: 1,
      timeout: 5,
      say: { text: 'Press 1 for sales, 2 for support, or 3 for billing.' },
    });
    expect(JSON.parse(String(doc))).toEqual({
      voxml_version: '1.0',
      instructions: [
        {
          verb: 'Gather',
          input: 'dtmf',
          action_url: 'https://example.com/handle-input',
          num_digits: 1,
          timeout: 5,
          say: { text: 'Press 1 for sales, 2 for support, or 3 for billing.' },
        },
      ],
    });
  });

  it('dials several numbers in order', () => {
    expect(new VoxML().dial(['+911', '+912']).toJSON().instructions[0]).toEqual({
      verb: 'Dial',
      numbers: [{ number: '+911' }, { number: '+912' }],
    });
  });

  it('serialises through JSON.stringify and drops undefined options', () => {
    const json = JSON.stringify(new VoxML().say('hi', { voice: undefined }).hangup());
    expect(json).toBe(
      '{"voxml_version":"1.0","instructions":[{"verb":"Say","text":"hi"},{"verb":"Hangup"}]}',
    );
  });

  it('returns copies, so the document cannot be mutated from outside', () => {
    const b = new VoxML().say('hi');
    const doc = b.toJSON();
    (doc.instructions[0] as { text: string }).text = 'changed';
    expect((b.toJSON().instructions[0] as { text: string }).text).toBe('hi');
  });
});

describe('VoxML validation', () => {
  const bad: Array<[string, () => unknown, RegExp]> = [
    ['empty Say', () => new VoxML().say(''), /"text" is required/],
    [
      'Gather without action_url',
      () => new VoxML().gather({} as never),
      /"action_url" is required/,
    ],
    ['Dial without destinations', () => new VoxML().dial({}), /at least one destination/],
    [
      'Dial entry without number',
      () => new VoxML().dial({ numbers: [{} as never] }),
      /numbers\[0\]/,
    ],
    [
      'Stream outbound_track',
      () => new VoxML().stream('wss://x', { track: 'outbound_track' as never }),
      /not supported/,
    ],
    [
      'Stream non-string parameter',
      () => new VoxML().stream('wss://x', { parameters: { a: 1 as never } }),
      /parameters\.a/,
    ],
    ['negative Pause', () => new VoxML().pause(-1), /non-negative integer/],
    ['fractional loop', () => new VoxML().play('https://x', { loop: 1.5 }), /non-negative integer/],
    ['bad Hangup reason', () => new VoxML().hangup('nope' as never), /must be one of/],
    ['bad Reject reason', () => new VoxML().reject('completed' as never), /must be one of/],
    ['unknown verb', () => new VoxML().add({ verb: 'Speak' } as never), /unknown verb "Speak"/],
    [
      'wrong version',
      () => validateVoxML({ voxml_version: '2.0', instructions: [] }),
      /voxml_version/,
    ],
    ['missing instructions', () => validateVoxML({ voxml_version: '1.0' }), /instructions/],
  ];

  for (const [name, fn, message] of bad) {
    it(`rejects ${name}`, () => {
      expect(fn).toThrow(VoxMLValidationError);
      expect(fn).toThrow(message);
    });
  }

  it('is a TryVoxError', () => {
    expect(() => new VoxML().say('')).toThrow(TryVoxError);
  });

  it('caps a document at 100 instructions', () => {
    const b = new VoxML();
    for (let i = 0; i < 100; i++) b.pause();
    expect(() => b.pause()).toThrow(/at most 100/);
    expect(() =>
      validateVoxML({ voxml_version: '1.0', instructions: Array(101).fill({ verb: 'Pause' }) }),
    ).toThrow(/at most 100/);
  });

  it('reports where the problem is', () => {
    expect(() =>
      VoxML.from({ voxml_version: '1.0', instructions: [{ verb: 'Pause' }, { verb: 'Play' }] }),
    ).toThrow(/instructions\[1\] \(Play\)/);
  });
});

describe('VoxML docs examples', () => {
  it('has examples to check', () => {
    expect(examples.length).toBeGreaterThan(20);
  });

  for (const [i, example] of examples.entries()) {
    it(`round-trips ${example.source} #${i}`, () => {
      const parsed = VoxML.from(example.document);
      expect(parsed.toJSON()).toEqual(example.document);
      expect(VoxML.from(JSON.stringify(example.document)).toJSON()).toEqual(example.document);
    });
  }
});
