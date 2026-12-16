const encoder = new TextEncoder();

export function utf8(value: string): Uint8Array {
  return encoder.encode(value);
}

export function base64(value: string): string {
  const bytes = utf8(value);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  if (typeof btoa === 'function') return btoa(binary);
  // Very old runtimes only; every supported runtime has btoa.
  const g = globalThis as unknown as {
    Buffer?: { from(s: string, enc: string): { toString(enc: string): string } };
  };
  if (g.Buffer) return g.Buffer.from(binary, 'binary').toString('base64');
  throw new Error('No base64 encoder available in this runtime');
}

export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/** Reads an environment variable without failing on runtimes that have no `process`. */
export function readEnv(name: string): string | undefined {
  try {
    const g = globalThis as unknown as {
      process?: { env?: Record<string, string | undefined> };
      Deno?: { env?: { get(name: string): string | undefined } };
    };
    const fromProcess = g.process?.env?.[name];
    if (fromProcess !== undefined) return fromProcess.trim() || undefined;
    return g.Deno?.env?.get(name)?.trim() || undefined;
  } catch {
    return undefined;
  }
}

/** Encodes one path segment. E.164 numbers keep their meaning: `+` becomes `%2B`. */
export function encodePathSegment(value: string): string {
  if (typeof value !== 'string' || value.length === 0) {
    throw new TypeError(`Expected a non-empty string path parameter, got ${JSON.stringify(value)}`);
  }
  return encodeURIComponent(value);
}

/** Tagged template that URL-encodes every interpolated value as a path segment. */
export function path(strings: TemplateStringsArray, ...values: string[]): string {
  let out = strings[0] ?? '';
  values.forEach((value, i) => {
    out += encodePathSegment(value) + (strings[i + 1] ?? '');
  });
  return out;
}
