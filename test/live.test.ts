/**
 * Read-only smoke test against the real API. Skipped unless TRYVOX_LIVE_TEST=1
 * and credentials are set in TRYVOX_AUTH_ID / TRYVOX_AUTH_TOKEN. It never
 * creates, changes or deletes anything.
 */
import { describe, expect, it } from 'vitest';
import TryVox from '../src/index.js';

const live = process.env.TRYVOX_LIVE_TEST === '1';

describe.skipIf(!live)('live API (read-only)', () => {
  const client = live ? new TryVox() : (undefined as unknown as TryVox);

  it('numbers.list', async () => {
    const page = await client.numbers.list({ per_page: 5 });
    expect(Array.isArray(page.data)).toBe(true);
    expect(typeof page.meta.total).toBe('number');
  });

  it('cdrs.list', async () => {
    const page = await client.cdrs.list({ per_page: 5 });
    expect(Array.isArray(page.data)).toBe(true);
  });

  it('transferSettings.get', async () => {
    const settings = await client.transferSettings.get();
    expect(typeof settings.editable).toBe('boolean');
  });
});
