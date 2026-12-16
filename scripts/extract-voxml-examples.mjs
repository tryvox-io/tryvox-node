// Copies every complete VoxML document example from the docs site into
// test/fixtures/voxml-docs-examples.json, so the builder's round-trip test
// checks against what the docs actually show.
//
// Usage: node scripts/extract-voxml-examples.mjs <path to docs-site/content/docs>
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const docsRoot = process.argv[2];
if (!docsRoot) {
  console.error('usage: node scripts/extract-voxml-examples.mjs <docs-site/content/docs>');
  process.exit(1);
}
const out = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../test/fixtures/voxml-docs-examples.json',
);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith('.mdx')) yield full;
  }
}

const examples = [];
for await (const file of walk(docsRoot)) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/```json\n([\s\S]*?)```/g)) {
    const block = match[1];
    if (!block.includes('"voxml_version"')) continue;
    try {
      examples.push({ source: relative(docsRoot, file), document: JSON.parse(block) });
    } catch {
      // Not valid JSON on its own (an excerpt); skip it.
    }
  }
}
await writeFile(out, JSON.stringify(examples, null, 2) + '\n');
console.log(`wrote ${examples.length} examples to ${out}`);
