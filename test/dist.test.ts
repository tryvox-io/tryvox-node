/**
 * Checks the built package (run `npm run build` first; skipped otherwise):
 * the CommonJS shape, and `instanceof` across the ESM and CJS builds.
 */
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '..');
const built =
  existsSync(resolve(root, 'dist/index.cjs')) && existsSync(resolve(root, 'dist/index.js'));
const require = createRequire(import.meta.url);

describe.skipIf(!built)('built package', () => {
  it('supports require() of the class itself and of named exports', () => {
    const cjs = require(resolve(root, 'dist/index.cjs'));
    expect(typeof cjs).toBe('function');
    expect(cjs.name).toBe('TryVox');
    expect(cjs.default).toBe(cjs);
    expect(cjs.TryVox).toBe(cjs);
    expect(typeof cjs.VoxML).toBe('function');
    expect(typeof cjs.webhooks.verify).toBe('function');
    const client = new cjs({ authId: 'a', authToken: 'b', fetch: () => {} });
    expect(client.authId).toBe('a');
  });

  it('matches errors across the ESM and CJS builds', async () => {
    const cjs = require(resolve(root, 'dist/index.cjs'));
    const esm = await import(resolve(root, 'dist/index.js'));
    const fromCjs = new cjs.RateLimitError({ status: 429 });
    const fromEsm = new esm.NotFoundError({ status: 404 });
    expect(fromCjs).toBeInstanceOf(esm.RateLimitError);
    expect(fromCjs).toBeInstanceOf(esm.APIError);
    expect(fromCjs).toBeInstanceOf(esm.default.TryVoxError);
    expect(fromCjs).not.toBeInstanceOf(esm.NotFoundError);
    expect(fromEsm).toBeInstanceOf(cjs.NotFoundError);
    expect(fromEsm).toBeInstanceOf(cjs.TryVoxError);
    expect(fromEsm).not.toBeInstanceOf(cjs.ConflictError);
  });
});
