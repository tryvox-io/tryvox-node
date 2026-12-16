# TryVox Node.js / TypeScript SDK

The official TypeScript SDK for the [TryVox](https://tryvox.io) voice API: place and control calls,
buy numbers, run voice applications, start AI agent calls, read call records and recordings,
verify webhooks and build VoxML.

- Zero runtime dependencies. Uses the global `fetch`.
- Node.js 18+, Bun, Deno, Cloudflare Workers and other Fetch runtimes.
- ESM and CommonJS builds with full type declarations.

Full API documentation: **https://docs.tryvox.io**

## Install

```sh
npm install tryvox
```

## Quickstart

Create an API key in the TryVox dashboard. The client reads `TRYVOX_AUTH_ID` and
`TRYVOX_AUTH_TOKEN` from the environment, or you can pass them in:

```ts
import TryVox from 'tryvox';

const client = new TryVox({
  authId: process.env.TRYVOX_AUTH_ID,
  authToken: process.env.TRYVOX_AUTH_TOKEN,
});
```

CommonJS works too: `const TryVox = require('tryvox');`

### Place a call

When the call connects, TryVox fetches your `answer_url`, which returns VoxML:

```ts
const call = await client.calls.create({
  from: '+918045671234', // a TryVox number you own
  to: '+919812345678',
  answer_url: 'https://example.com/answer',
  hangup_url: 'https://example.com/hangup',
  webhook_secret: process.env.TRYVOX_WEBHOOK_SECRET, // signs this call's callbacks
});
console.log(call.request_uuid, call.status);
```

Your `answer_url` handler, using the VoxML builder:

```ts
import express from 'express';
import { VoxML } from 'tryvox';

const app = express();
app.post('/answer', (_req, res) => {
  res.json(
    new VoxML()
      .say('Hello from TryVox.')
      .gather({
        action_url: 'https://example.com/menu',
        num_digits: 1,
        say: 'Press 1 to talk to sales.',
      })
      .say('We did not get a choice. Goodbye.')
      .hangup(),
  );
});
```

### Smart transfer

A transfer with a `summary` is a smart transfer: the summary is read to whoever answers, and the
result carries a `transfer_id`. A plain transfer resolves to `null`.

```ts
const transfer = await client.calls.transfer(call.request_uuid, {
  destinations: ['+919811111111', '+919822222222'],
  strategy: 'sequential',
  summary: 'Asha wants to upgrade to the annual plan.',
  accept: 'press_1',
});
console.log(transfer?.transfer_id);
```

### Verify a webhook

Verify the **raw** request body before parsing it: re-serialising JSON changes the bytes.

```ts
app.post('/hangup', express.raw({ type: 'application/json' }), (req, res) => {
  try {
    const event = client.webhooks.constructEvent(
      req.body, // Buffer
      req.headers,
      process.env.TRYVOX_WEBHOOK_SECRET,
    );
    if (event.type === 'call.hangup' || event.type === 'call.ended') {
      console.log(event.data.callUuid, event.data.status, event.data.billsec);
    }
    res.sendStatus(200);
  } catch {
    res.sendStatus(400);
  }
});
```

In Fetch-style handlers (Next.js route handlers, Cloudflare Workers, Bun, Deno):

```ts
import { webhooks } from 'tryvox';

export async function POST(request: Request) {
  const event = await webhooks.constructEventFromRequest(
    request,
    process.env.TRYVOX_WEBHOOK_SECRET,
  );
  // ...
  return new Response(null, { status: 200 });
}
```

### List call records with auto-pagination

Every paginated `list()` can be awaited for one page, or iterated with `for await` to walk every
item across pages (the next page is fetched only when needed):

```ts
for await (const cdr of client.cdrs.list({
  start_date: '2026-12-01',
  call_direction: 'outbound',
})) {
  console.log(cdr.uuid, cdr.outcome, cdr.billsec, cdr.cost);
}

// One page at a time:
const page = await client.cdrs.list({ per_page: 50 });
console.log(page.data.length, page.meta.total, page.totalPages);
if (page.hasNextPage()) {
  const next = await page.getNextPage();
}

// Collect up to N items:
const recent = await client.cdrs.list().toArray(200);
```

## API reference

Every method takes an optional last argument of [request options](#per-request-options). Models
keep the API's wire names (snake_case), so field names match the
[API docs](https://docs.tryvox.io). `{auth_id}` in a path is always filled in from the client's
credentials; it is never a method argument. Path parameters are URL-encoded for you (an E.164
`+` is sent as `%2B`).

### Calls

| Method                                           | HTTP                                                 | Returns                  |
| ------------------------------------------------ | ---------------------------------------------------- | ------------------------ |
| `client.calls.create(params)`                    | `POST /voice/accounts/{auth_id}/calls`               | `Call`                   |
| `client.calls.list(params?)`                     | `GET /voice/accounts/{auth_id}/calls`                | `Call[]` (not paginated) |
| `client.calls.get(callUuid)`                     | `GET /voice/accounts/{auth_id}/calls/{call_uuid}`    | `Call`                   |
| `client.calls.hangup(callUuid)`                  | `DELETE /voice/accounts/{auth_id}/calls/{call_uuid}` | `void`                   |
| `client.calls.transfer(callUuid, params?)`       | `POST …/calls/{call_uuid}/transfer`                  | `Transfer \| null`       |
| `client.calls.record.start(callUuid, params?)`   | `POST …/calls/{call_uuid}/record`                    | `void`                   |
| `client.calls.record.stop(callUuid)`             | `DELETE …/calls/{call_uuid}/record`                  | `void`                   |
| `client.calls.speak(callUuid, { text, … })`      | `POST …/calls/{call_uuid}/speak`                     | `void`                   |
| `client.calls.play(callUuid, { urls, … })`       | `POST …/calls/{call_uuid}/play`                      | `void`                   |
| `client.calls.sendDtmf(callUuid, { digits, … })` | `POST …/calls/{call_uuid}/dtmf`                      | `void`                   |

`calls.list` and `calls.get` only see calls from the last 24 hours. Older calls are call records
(`client.cdrs`).

### Numbers

| Method                                                       | HTTP                                                      | Returns                    |
| ------------------------------------------------------------ | --------------------------------------------------------- | -------------------------- |
| `client.numbers.search(params?)`                             | `GET /account/{auth_id}/inventory/numbers`                | `HasMorePage<PhoneNumber>` |
| `client.numbers.buy({ e164, plan_code? })`                   | `POST /account/{auth_id}/numbers/purchase-from-inventory` | `PhoneNumber`              |
| `client.numbers.list(params?)`                               | `GET /account/{auth_id}/numbers`                          | `Page<PhoneNumber>`        |
| `client.numbers.get(e164)`                                   | `GET /account/{auth_id}/numbers/{e164}`                   | `PhoneNumber`              |
| `client.numbers.assignApplication(e164, { application_id })` | `POST /account/{auth_id}/numbers/{e164}/application`      | `PhoneNumber`              |

### Applications

| Method                                   | HTTP                              | Returns             |
| ---------------------------------------- | --------------------------------- | ------------------- |
| `client.applications.list(params?)`      | `GET /voice/applications`         | `Page<Application>` |
| `client.applications.create(params)`     | `POST /voice/applications`        | `Application`       |
| `client.applications.get(id)`            | `GET /voice/applications/{id}`    | `Application`       |
| `client.applications.update(id, params)` | `PATCH /voice/applications/{id}`  | `Application`       |
| `client.applications.delete(id)`         | `DELETE /voice/applications/{id}` | `void`              |

### AI agents

| Method                                                         | HTTP                                  | Returns                      |
| -------------------------------------------------------------- | ------------------------------------- | ---------------------------- |
| `client.aiProviders.list()`                                    | `GET /ai/providers`                   | `AiProviderName[]`           |
| `client.aiIntegrations.list()`                                 | `GET /ai/integrations`                | `AiIntegration[]`            |
| `client.aiIntegrations.create({ provider, name, api_key })`    | `POST /ai/integrations`               | `AiIntegration`              |
| `client.aiIntegrations.get(id)`                                | `GET /ai/integrations/{id}`           | `AiIntegration`              |
| `client.aiIntegrations.update(id, params)`                     | `PATCH /ai/integrations/{id}`         | `AiIntegration`              |
| `client.aiIntegrations.bindings.list(integrationId)`           | `GET /ai/integrations/{id}/bindings`  | `AiBinding[]`                |
| `client.aiIntegrations.bindings.create(integrationId, params)` | `POST /ai/integrations/{id}/bindings` | `AiBinding`                  |
| `client.aiIntegrations.bindings.update(bindingId, params)`     | `PATCH /ai/bindings/{id}`             | `AiBinding`                  |
| `client.aiIntegrations.bindings.delete(bindingId)`             | `DELETE /ai/bindings/{id}`            | `AiBindingDeleteResult`      |
| `client.aiCalls.create(integrationId, { to, … })`              | `POST /ai/integrations/{id}/calls`    | `AiCall`                     |
| `client.aiCalls.list(params?)`                                 | `GET /ai/calls`                       | `CursorPage<AiCallListItem>` |
| `client.aiCalls.get(conversationId)`                           | `GET /ai/calls/{conversation_id}`     | `AiCall`                     |

```ts
const aiCall = await client.aiCalls.create(integrationId, {
  to: '+919812345678',
  dynamic_variables: { customer_name: 'Asha' },
  client_ref: 'order-1042',
});
```

`bindings.delete` resolves to `{ deleted: true, orphaned: false }` normally. `orphaned: true`
(with a `warning`) means TryVox unbound the number but could not remove it at the provider:
remove it in the provider's dashboard.

### Call records, recordings and settings

| Method                                   | HTTP                                       | Returns            |
| ---------------------------------------- | ------------------------------------------ | ------------------ |
| `client.cdrs.list(params?)`              | `GET /account/{auth_id}/cdr`               | `Page<Cdr>`        |
| `client.cdrs.get(uuid)`                  | `GET /account/{auth_id}/cdr/{uuid}`        | `CdrDetail`        |
| `client.recordings.list(params?)`        | `GET /account/{auth_id}/recordings`        | `Page<Recording>`  |
| `client.recordings.get(id)`              | `GET /account/{auth_id}/recordings/{id}`   | `Recording`        |
| `client.transferSettings.get()`          | `GET /account/{auth_id}/settings/transfer` | `TransferSettings` |
| `client.transferSettings.update(params)` | `PUT /account/{auth_id}/settings/transfer` | `TransferSettings` |

`cdrs.get` returns `{ cdr, stream_cdrs }`. A record's `recording_url` is a path that already
starts with `/v1`; turn it into a full URL with `client.cdrs.recordingUrl(detail.cdr)` (or
`client.resolveUrl(path)`) and fetch it with `client.authHeaders()`:

```ts
const { cdr } = await client.cdrs.get(callUuid);
const url = client.cdrs.recordingUrl(cdr);
if (url) {
  const audio = await fetch(url, { headers: client.authHeaders() });
}
```

### Pagination

| List                                                                | Page type     | How it pages                         |
| ------------------------------------------------------------------- | ------------- | ------------------------------------ |
| `numbers.list`, `applications.list`, `cdrs.list`, `recordings.list` | `Page`        | `page` / `per_page`, `meta.total`    |
| `numbers.search`                                                    | `HasMorePage` | `page` / `per_page`, `meta.has_more` |
| `aiCalls.list`                                                      | `CursorPage`  | `cursor` / `next_cursor`             |
| `calls.list`, `aiIntegrations.list`, `bindings.list`                | plain array   | not paginated                        |

Every page type has `data`, `hasNextPage()`, `getNextPage()`, `iterPages()` and is itself
async-iterable over every item from that page onwards.

## VoxML

`VoxML` builds the JSON documents your `answer_url`, Gather `action_url` and Redirect targets
return. Each method validates its instruction as you add it and returns the builder.

```ts
import { VoxML } from 'tryvox';

const doc = new VoxML()
  .say('Thanks for calling Acme.', { language: 'en-IN' })
  .gather({
    action_url: 'https://example.com/ivr/main',
    num_digits: 1,
    timeout: 6,
    say: 'For sales, press 1.',
  })
  .dial(['+919000000001', '+919000000002'], { timeout: 20 })
  .record({ max_length: 120, action_url: 'https://example.com/voicemail' })
  .pause(120)
  .hangup();

JSON.stringify(doc); // {"voxml_version":"1.0","instructions":[...]}
```

| Method                                        | Verb                                                   |
| --------------------------------------------- | ------------------------------------------------------ |
| `.say(text, options?)`                        | `Say`                                                  |
| `.play(url, options?)`                        | `Play`                                                 |
| `.gather(options)`                            | `Gather` (`say` / `play` prompt as a string or object) |
| `.dial(numberOrNumbers \| options, options?)` | `Dial` (`numbers`, `sip`, `client`)                    |
| `.record(options?)`                           | `Record`                                               |
| `.stream(url, options?)`                      | `Stream`                                               |
| `.conference(name, options?)`                 | `Conference`                                           |
| `.redirect(url, options?)`                    | `Redirect`                                             |
| `.pause(length?)`                             | `Pause`                                                |
| `.hangup(reason?)`                            | `Hangup`                                               |
| `.reject(reason?)`                            | `Reject`                                               |
| `.add(instruction)`                           | any raw instruction                                    |

`VoxML.from(documentOrJson)` validates an existing document and returns a builder;
`VoxML.validate(document)` only validates. Invalid input throws `VoxMLValidationError` naming the
instruction and field. Fields the platform accepts but ignores today (such as `Record.timeout` or
`Conference.muted`) are typed and marked as ignored in their doc comments.

## Webhooks

`client.webhooks` (or the standalone `webhooks` export, which needs no API credentials):

| Method                                                           | Does                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------- |
| `verify(rawBody, headers, secret?, toleranceOrOptions?)`         | Throws `WebhookVerificationError` unless genuine        |
| `constructEvent(rawBody, headers, secret?, toleranceOrOptions?)` | Verifies, then returns a typed `WebhookEvent`           |
| `constructEventFromRequest(request, secret?, options?)`          | The same for a Fetch `Request`                          |
| `parseEvent(rawBody, headers?)`                                  | Parses **without** verifying                            |
| `sign(rawBody, secret?, timestamp?)`                             | Produces the headers TryVox would send (for your tests) |

- `rawBody` is a string, `Buffer`, `Uint8Array` or `ArrayBuffer`; `headers` is a Fetch `Headers`
  object or Node's `req.headers`.
- `X-TryVox-Signature` (`t=…,v1=…`, HMAC-SHA256 over `{timestamp}.{body}`) is checked in constant
  time and the timestamp must be within 300 seconds (configurable). Without it, the legacy
  `X-Webhook-Signature` (`sha256=…` over the body) is accepted.
- `secret` defaults to the client's `webhookSecret` option.

Event types: `call.ringing`, `call.answered`, `call.hangup` (per-call URLs), `call.ended`
(subscription), `dial.action` (a Dial's `action_url`), `recording.completed`, and `unknown`.
`event.data` has camelCase fields (`callUuid`, `accountId`, `billsec`, `recordingId`, …);
`event.raw` is the payload exactly as sent. The event name comes from the `X-TryVox-Event` header
when present, because a `call.ended` body says `"Event": "Hangup"`.

## Errors

Every error extends `TryVoxError`. API errors extend `APIError` and carry `status`, `code` (the
API's error code — branch on this, not the message), `message`, `requestId` and the raw `body`.

| Class                   | When                                                         |
| ----------------------- | ------------------------------------------------------------ |
| `ValidationError`       | 400, 422, or an AI endpoint's `INVALID_BODY` / `BAD_REQUEST` |
| `AuthenticationError`   | 401                                                          |
| `PermissionDeniedError` | 403                                                          |
| `NotFoundError`         | 404                                                          |
| `ConflictError`         | 409                                                          |
| `RateLimitError`        | 429 (call capacity on TryVox), with `retryAfter`             |
| `InternalServerError`   | 5xx                                                          |
| `APIError`              | any other status, such as 402 (insufficient balance)         |
| `ConnectionError`       | the request could not be sent or no response arrived         |
| `TimeoutError`          | no response within `timeout` (extends `ConnectionError`)     |

```ts
import TryVox from 'tryvox';

try {
  await client.calls.create({ from, to, answer_url });
} catch (err) {
  if (err instanceof TryVox.RateLimitError) {
    // concurrent-call or calls-per-second limit reached
  } else if (err instanceof TryVox.APIError) {
    console.error(err.status, err.code, err.message, err.requestId);
  } else {
    throw err;
  }
}
```

The classes are also named exports (`import { RateLimitError } from 'tryvox'`). `instanceof` works
even if your app ends up loading both the ESM and the CommonJS build.

## Retries

Failed requests are retried up to `maxRetries` times (default 2) with exponential backoff
(0.5s, 1s, 2s, … capped at 8s, with jitter), honouring `Retry-After`:

- **429** is retried for every method. On TryVox a 429 means the request was refused before
  anything happened, so retrying cannot duplicate work.
- **502, 503, 504 and connection failures/timeouts** are retried only for `GET`, `HEAD`, `PUT`
  and `DELETE`.
- **`POST` and `PATCH` are never retried on a 5xx or a connection failure.** A request that may
  have reached the server is not sent again, so `calls.create` or `aiCalls.create` can never ring
  a phone twice. Handle those errors yourself (for example, check `calls.list` before retrying).

## Configuration

```ts
const client = new TryVox({
  authId: 'TJ…', // default: TRYVOX_AUTH_ID
  authToken: '…', // default: TRYVOX_AUTH_TOKEN
  baseURL: 'https://api.tryvox.io/v1', // default; TRYVOX_BASE_URL also works
  timeout: 60_000, // ms per attempt
  maxRetries: 2,
  fetch: customFetch, // any Fetch implementation
  defaultHeaders: { 'X-My-Header': 'value' },
  webhookSecret: process.env.TRYVOX_WEBHOOK_SECRET,
  logger: console, // one debug line per request: method, path, status, request ID
});
```

The logger never receives headers, query strings or bodies. Treat `AiIntegration.settings` (it
can hold provider webhook secrets) and `AiIntegration.webhook_url` (it carries a secret `?s=`
parameter) as credentials and keep them out of your own logs.

### Per-request options

```ts
await client.calls.get(callUuid, {
  timeout: 5_000,
  maxRetries: 0,
  headers: { 'X-Trace-Id': 'abc' },
  signal: abortController.signal,
});
```

## API quirks the SDK smooths over

- Most responses are `{"data": …}`; the SDK returns the inner value. `aiProviders.list`,
  `aiCalls.create` and `aiCalls.get` are unwrapped on the wire; `aiCalls.list` is wrapped twice.
- `cdrs.get` nests the record one level deeper (`{ cdr, stream_cdrs }`).
- `AiCall.duration` versus `AiCallListItem.duration_seconds`: same meaning, different names.
- `Application.account_id` is a tenant UUID, not an Auth ID.
- Call webhooks are PascalCase (`AccountId` with a lower-case `d`); `recording.completed` is
  snake_case. Typed events give both camelCase names.

## Development

```sh
npm install
npm run generate   # regenerate src/generated/openapi.ts from spec/openapi.json
npm run lint
npm run typecheck
npm test
npm run build
```

`TRYVOX_LIVE_TEST=1 npm test` also runs a read-only smoke test against the real API with the
credentials in your environment.

## License

MIT
