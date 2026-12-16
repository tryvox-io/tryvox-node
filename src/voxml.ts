/**
 * A typed builder for VoxML, TryVox's JSON call-control documents.
 *
 * Return a document from your `answer_url`, a Gather's `action_url` or a
 * Redirect target:
 *
 * ```ts
 * import { VoxML } from 'tryvox';
 *
 * const doc = new VoxML()
 *   .say('Welcome to Acme.')
 *   .gather({ action_url: 'https://example.com/menu', num_digits: 1, say: 'Press 1 for sales.' })
 *   .say('We did not get your choice. Goodbye.')
 *   .hangup();
 *
 * res.json(doc); // {"voxml_version":"1.0","instructions":[...]}
 * ```
 *
 * Field names are the wire names from https://docs.tryvox.io/voxml. Fields the
 * platform accepts but ignores today are typed and marked as ignored.
 */
import { TryVoxError } from './errors.js';

export const VOXML_VERSION = '1.0';
/** The most instructions one document may hold. */
export const VOXML_MAX_INSTRUCTIONS = 100;

type HttpMethod = 'GET' | 'POST';

/** Text to speech. */
export interface SayInstruction {
  verb: 'Say';
  /** Text to speak. */
  text: string;
  /** Voice identifier. Defaults to the platform voice for the language. */
  voice?: string;
  /** BCP-47 language tag. Default en-IN. */
  language?: string;
  /** Times to speak the text. 0 or omitted means once; there is no infinite loop. */
  loop?: number;
  /** Accepted and ignored: the speech engine is chosen by the platform. */
  engine?: string;
}

/** Plays an audio file (WAV, MP3 or OGG over HTTPS). */
export interface PlayInstruction {
  verb: 'Play';
  url: string;
  /** Times to play the file. 0 or omitted means once; there is no infinite loop. */
  loop?: number;
}

export type SayPrompt = Omit<SayInstruction, 'verb'>;
export type PlayPrompt = Omit<PlayInstruction, 'verb'>;

/** Collects DTMF digits and POSTs them to `action_url`. */
export interface GatherInstruction {
  verb: 'Gather';
  /** URL the gathered input is POSTed to. It must return the next VoxML document. */
  action_url: string;
  /** Only `dtmf` is collected today; `speech` behaves exactly like `dtmf`. */
  input?: 'dtmf' | 'speech';
  /** Accepted and ignored: action_url is always called with POST. */
  method?: HttpMethod;
  /** Seconds to wait for input. Default 5. */
  timeout?: number;
  /** Exact number of digits to collect; submits as soon as they are entered. */
  num_digits?: number;
  /** Key that ends gathering; stripped from the digits. Default `#`. */
  finish_on_key?: string;
  /** Prompt spoken while gathering. */
  say?: SayPrompt;
  /** Prompt played while gathering. */
  play?: PlayPrompt;
}

export interface DialNumber {
  /** Phone number to dial. */
  number: string;
  /** DTMF sent after connection. Only the first one set in the list is used. */
  send_digits?: string;
}

export interface DialSip {
  uri: string;
  /** Accepted and ignored: TryVox does not answer a digest challenge. */
  username?: string;
  /** Accepted and ignored: TryVox does not answer a digest challenge. */
  password?: string;
}

export interface DialClient {
  name: string;
}

/** Connects the call to other parties, tried one after another. */
export interface DialInstruction {
  verb: 'Dial';
  numbers?: DialNumber[];
  sip?: DialSip[];
  client?: DialClient[];
  /** Notified with the dial outcome when the call ends. Notification only. */
  action_url?: string;
  action_method?: HttpMethod;
  /** Seconds each destination rings. Default 30. */
  timeout?: number;
  /** Caller ID shown to the dialled party. On phone numbers it must be a number you own. */
  caller_id?: string;
  /** Accepted and ignored: the whole call's time_limit applies. */
  time_limit?: number;
  /** Accepted and ignored: use Record or calls.record.start. */
  record?: boolean;
  /** Accepted and ignored. */
  ring_tone?: string;
}

/** Starts recording and moves straight on to the next instruction. */
export interface RecordInstruction {
  verb: 'Record';
  /** Maximum length in seconds. Default 3600. */
  max_length?: number;
  /** Beep before recording. Default true. */
  play_beep?: boolean;
  /** Receives a recording.completed payload when the recording is saved. */
  action_url?: string;
  method?: HttpMethod;
  /** Accepted and ignored: silence does not stop the recording. */
  timeout?: number;
  /** Accepted and ignored: key presses do not stop the recording. */
  finish_on_key?: string;
  /** Accepted and ignored. */
  trim?: string;
  /** Accepted and ignored. */
  transcribe?: boolean;
  /** Accepted and ignored. */
  transcription_url?: string;
}

/** Streams live call audio (8 kHz L16 PCM) to a WebSocket. */
export interface StreamInstruction {
  verb: 'Stream';
  /** WebSocket endpoint; use wss:// in production. */
  url: string;
  /** `inbound_track` (caller side, default) or `both_tracks` (mono mix). */
  track?: 'inbound_track' | 'both_tracks';
  /** String metadata sent as the first WebSocket text frame. */
  parameters?: Record<string, string>;
  /** Also send the caller's key presses as text frames. */
  dtmf?: boolean;
  /** Send a playbackFinished frame as each clip you sent finishes. */
  playback_events?: boolean;
}

/** Joins the caller into a named room. Instructions after it are not run. */
export interface ConferenceInstruction {
  verb: 'Conference';
  /** Room name, scoped to your account. */
  name: string;
  /** Accepted and ignored today. */
  muted?: boolean;
  /** Accepted and ignored today. */
  start_on_enter?: boolean;
  /** Accepted and ignored today. */
  end_on_exit?: boolean;
  /** Accepted and ignored today. */
  max_participants?: number;
  /** Accepted and ignored today. */
  wait_url?: string;
  /** Accepted and ignored today. */
  status_callback_url?: string;
  /** Accepted and ignored today. */
  record?: boolean;
  /** Accepted and ignored today. */
  beep?: boolean;
}

/** Fetches a new document from `url` and runs it instead of the rest of this one. */
export interface RedirectInstruction {
  verb: 'Redirect';
  url: string;
  /** Default POST. */
  method?: HttpMethod;
}

export interface PauseInstruction {
  verb: 'Pause';
  /** Seconds. Default 1. */
  length?: number;
}

export interface HangupInstruction {
  verb: 'Hangup';
  /** Default completed. */
  reason?: 'completed' | 'busy' | 'rejected';
}

/** Rejects an incoming call without answering it. */
export interface RejectInstruction {
  verb: 'Reject';
  /** Default rejected. */
  reason?: 'rejected' | 'busy';
}

export type VoxMLInstruction =
  | SayInstruction
  | PlayInstruction
  | GatherInstruction
  | DialInstruction
  | RecordInstruction
  | StreamInstruction
  | ConferenceInstruction
  | RedirectInstruction
  | PauseInstruction
  | HangupInstruction
  | RejectInstruction;

export type VoxMLVerb = VoxMLInstruction['verb'];

export interface VoxMLDocument {
  voxml_version: typeof VOXML_VERSION;
  instructions: VoxMLInstruction[];
}

type Options<T extends VoxMLInstruction, Omitted extends keyof T = never> = Omit<
  T,
  'verb' | Omitted
>;

export type GatherOptions = Omit<GatherInstruction, 'verb' | 'say' | 'play'> & {
  /** Prompt spoken while gathering: the text, or a Say with voice and language. */
  say?: string | SayPrompt;
  /** Prompt played while gathering: the URL, or a Play with loop. */
  play?: string | PlayPrompt;
};

export type DialOptions = Options<DialInstruction>;

/** Thrown when a VoxML document or instruction is invalid. */
export class VoxMLValidationError extends TryVoxError {
  static override readonly kind: string = 'VoxMLValidationError';
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const VERBS: ReadonlySet<string> = new Set<VoxMLVerb>([
  'Say',
  'Play',
  'Gather',
  'Dial',
  'Record',
  'Stream',
  'Conference',
  'Redirect',
  'Pause',
  'Hangup',
  'Reject',
]);

function fail(where: string, message: string): never {
  throw new VoxMLValidationError(`${where}: ${message}`);
}

function requireString(obj: Record<string, unknown>, key: string, where: string): void {
  if (typeof obj[key] !== 'string' || (obj[key] as string).length === 0) {
    fail(where, `"${key}" is required and must be a non-empty string`);
  }
}

function optionalType(
  obj: Record<string, unknown>,
  key: string,
  type: 'string' | 'boolean' | 'integer' | 'object',
  where: string,
): void {
  const v = obj[key];
  if (v === undefined) return;
  const ok =
    type === 'integer'
      ? Number.isInteger(v) && (v as number) >= 0
      : type === 'object'
        ? !!v && typeof v === 'object' && !Array.isArray(v)
        : typeof v === type;
  if (!ok) {
    fail(where, `"${key}" must be ${type === 'integer' ? 'a non-negative integer' : `a ${type}`}`);
  }
}

function optionalEnum(
  obj: Record<string, unknown>,
  key: string,
  values: readonly string[],
  where: string,
): void {
  const v = obj[key];
  if (v === undefined) return;
  if (typeof v !== 'string' || !values.includes(v)) {
    fail(where, `"${key}" must be one of ${values.map((x) => `"${x}"`).join(', ')}`);
  }
}

function validateSayFields(obj: Record<string, unknown>, where: string): void {
  requireString(obj, 'text', where);
  optionalType(obj, 'voice', 'string', where);
  optionalType(obj, 'language', 'string', where);
  optionalType(obj, 'loop', 'integer', where);
  optionalType(obj, 'engine', 'string', where);
}

function validatePlayFields(obj: Record<string, unknown>, where: string): void {
  requireString(obj, 'url', where);
  optionalType(obj, 'loop', 'integer', where);
}

function validateList(
  obj: Record<string, unknown>,
  key: string,
  requiredField: string,
  where: string,
): number {
  const list = obj[key];
  if (list === undefined) return 0;
  if (!Array.isArray(list)) fail(where, `"${key}" must be an array`);
  list.forEach((entry, i) => {
    if (!entry || typeof entry !== 'object') fail(`${where}.${key}[${i}]`, 'must be an object');
    requireString(entry as Record<string, unknown>, requiredField, `${where}.${key}[${i}]`);
  });
  return list.length;
}

/** Validates one instruction; throws {@link VoxMLValidationError} with its location. */
export function validateInstruction(value: unknown, where = 'instruction'): VoxMLInstruction {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(where, 'must be an object');
  const obj = value as Record<string, unknown>;
  const verb = obj.verb;
  if (typeof verb !== 'string' || !VERBS.has(verb)) {
    fail(where, `unknown verb ${JSON.stringify(verb)}; expected one of ${[...VERBS].join(', ')}`);
  }
  const at = `${where} (${verb})`;
  switch (verb as VoxMLVerb) {
    case 'Say':
      validateSayFields(obj, at);
      break;
    case 'Play':
      validatePlayFields(obj, at);
      break;
    case 'Gather':
      requireString(obj, 'action_url', at);
      optionalEnum(obj, 'input', ['dtmf', 'speech'], at);
      optionalType(obj, 'timeout', 'integer', at);
      optionalType(obj, 'num_digits', 'integer', at);
      optionalType(obj, 'finish_on_key', 'string', at);
      optionalType(obj, 'say', 'object', at);
      optionalType(obj, 'play', 'object', at);
      if (obj.say) validateSayFields(obj.say as Record<string, unknown>, `${at}.say`);
      if (obj.play) validatePlayFields(obj.play as Record<string, unknown>, `${at}.play`);
      break;
    case 'Dial': {
      const count =
        validateList(obj, 'numbers', 'number', at) +
        validateList(obj, 'sip', 'uri', at) +
        validateList(obj, 'client', 'name', at);
      if (count === 0) fail(at, 'needs at least one destination in "numbers", "sip" or "client"');
      optionalType(obj, 'action_url', 'string', at);
      optionalEnum(obj, 'action_method', ['GET', 'POST'], at);
      optionalType(obj, 'timeout', 'integer', at);
      optionalType(obj, 'caller_id', 'string', at);
      break;
    }
    case 'Record':
      optionalType(obj, 'max_length', 'integer', at);
      optionalType(obj, 'play_beep', 'boolean', at);
      optionalType(obj, 'action_url', 'string', at);
      optionalEnum(obj, 'method', ['GET', 'POST'], at);
      break;
    case 'Stream':
      requireString(obj, 'url', at);
      if (obj.track === 'outbound_track') {
        fail(at, '"outbound_track" is not supported; use "inbound_track" or "both_tracks"');
      }
      optionalEnum(obj, 'track', ['inbound_track', 'both_tracks'], at);
      optionalType(obj, 'parameters', 'object', at);
      if (obj.parameters) {
        for (const [k, v] of Object.entries(obj.parameters as object)) {
          if (typeof v !== 'string') fail(at, `parameters.${k} must be a string`);
        }
      }
      optionalType(obj, 'dtmf', 'boolean', at);
      optionalType(obj, 'playback_events', 'boolean', at);
      break;
    case 'Conference':
      requireString(obj, 'name', at);
      break;
    case 'Redirect':
      requireString(obj, 'url', at);
      optionalEnum(obj, 'method', ['GET', 'POST'], at);
      break;
    case 'Pause':
      optionalType(obj, 'length', 'integer', at);
      break;
    case 'Hangup':
      optionalEnum(obj, 'reason', ['completed', 'busy', 'rejected'], at);
      break;
    case 'Reject':
      optionalEnum(obj, 'reason', ['rejected', 'busy'], at);
      break;
  }
  return obj as unknown as VoxMLInstruction;
}

/** Validates a whole document; throws {@link VoxMLValidationError} on the first problem. */
export function validateVoxML(value: unknown): VoxMLDocument {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail('document', 'must be an object');
  }
  const doc = value as Record<string, unknown>;
  if (doc.voxml_version !== VOXML_VERSION) {
    fail('document', `"voxml_version" must be "${VOXML_VERSION}"`);
  }
  if (!Array.isArray(doc.instructions)) fail('document', '"instructions" must be an array');
  if (doc.instructions.length > VOXML_MAX_INSTRUCTIONS) {
    fail('document', `at most ${VOXML_MAX_INSTRUCTIONS} instructions are allowed`);
  }
  doc.instructions.forEach((instruction, i) =>
    validateInstruction(instruction, `instructions[${i}]`),
  );
  return doc as unknown as VoxMLDocument;
}

// ---------------------------------------------------------------------------
// Builder
// ---------------------------------------------------------------------------

function compact<T extends object>(obj: T): T {
  const out = {} as T;
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) (out as Record<string, unknown>)[k] = v;
  }
  return out;
}

/**
 * Builds a VoxML document. Every verb method validates its instruction and
 * returns the builder, so calls chain. `JSON.stringify(builder)` and
 * `res.json(builder)` produce the document.
 */
export class VoxML {
  static readonly version = VOXML_VERSION;
  static readonly maxInstructions = VOXML_MAX_INSTRUCTIONS;

  #instructions: VoxMLInstruction[] = [];

  /** Starts a document, optionally from existing instructions. */
  constructor(instructions: Iterable<VoxMLInstruction> = []) {
    for (const instruction of instructions) this.add(instruction);
  }

  /** Parses and validates a document (object or JSON string) into a builder. */
  static from(document: VoxMLDocument | string | unknown): VoxML {
    const value = typeof document === 'string' ? JSON.parse(document) : document;
    return new VoxML(validateVoxML(value).instructions);
  }

  /** Validates a document without building one. */
  static validate(document: unknown): VoxMLDocument {
    return validateVoxML(document);
  }

  /** The instructions so far. */
  get instructions(): readonly VoxMLInstruction[] {
    return this.#instructions;
  }

  /** Appends a raw instruction after validating it. */
  add(instruction: VoxMLInstruction): this {
    if (this.#instructions.length >= VOXML_MAX_INSTRUCTIONS) {
      throw new VoxMLValidationError(
        `document: at most ${VOXML_MAX_INSTRUCTIONS} instructions are allowed`,
      );
    }
    this.#instructions.push(
      validateInstruction(compact(instruction), `instructions[${this.#instructions.length}]`),
    );
    return this;
  }

  /** Speaks text. */
  say(text: string, options: Options<SayInstruction, 'text'> = {}): this {
    return this.add({ verb: 'Say', text, ...options });
  }

  /** Plays an audio file. */
  play(url: string, options: Options<PlayInstruction, 'url'> = {}): this {
    return this.add({ verb: 'Play', url, ...options });
  }

  /** Collects digits, with an optional spoken (`say`) or played (`play`) prompt. */
  gather(options: GatherOptions): this {
    const { say, play, ...rest } = options;
    const instruction: GatherInstruction = { verb: 'Gather', ...rest };
    if (say !== undefined) instruction.say = typeof say === 'string' ? { text: say } : say;
    if (play !== undefined) instruction.play = typeof play === 'string' ? { url: play } : play;
    return this.add(instruction);
  }

  /**
   * Connects the call onward. Pass a number or a list of numbers (tried in
   * order), or the full options with `numbers`, `sip` and `client`.
   */
  dial(target: string | string[] | DialOptions, options: Omit<DialOptions, 'numbers'> = {}): this {
    if (typeof target === 'string' || Array.isArray(target)) {
      const list = typeof target === 'string' ? [target] : target;
      return this.add({ verb: 'Dial', numbers: list.map((number) => ({ number })), ...options });
    }
    return this.add({ verb: 'Dial', ...target, ...options });
  }

  /** Starts recording and continues with the next instruction. */
  record(options: Options<RecordInstruction> = {}): this {
    return this.add({ verb: 'Record', ...options });
  }

  /** Streams call audio to a WebSocket. */
  stream(url: string, options: Options<StreamInstruction, 'url'> = {}): this {
    return this.add({ verb: 'Stream', url, ...options });
  }

  /** Joins a named conference room. */
  conference(name: string, options: Options<ConferenceInstruction, 'name'> = {}): this {
    return this.add({ verb: 'Conference', name, ...options });
  }

  /** Continues with the document at `url`. */
  redirect(url: string, options: Options<RedirectInstruction, 'url'> = {}): this {
    return this.add({ verb: 'Redirect', url, ...options });
  }

  /** Waits `length` seconds (default 1). */
  pause(length?: number): this {
    return this.add(length === undefined ? { verb: 'Pause' } : { verb: 'Pause', length });
  }

  /** Ends the call. */
  hangup(reason?: HangupInstruction['reason']): this {
    return this.add(reason === undefined ? { verb: 'Hangup' } : { verb: 'Hangup', reason });
  }

  /** Rejects an incoming call without answering. */
  reject(reason?: RejectInstruction['reason']): this {
    return this.add(reason === undefined ? { verb: 'Reject' } : { verb: 'Reject', reason });
  }

  /** The document as a plain object. */
  toJSON(): VoxMLDocument {
    return {
      voxml_version: VOXML_VERSION,
      instructions: this.#instructions.map((i) => clone(i)),
    };
  }

  /** The document as a JSON string. */
  toString(): string {
    return JSON.stringify(this.toJSON());
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
