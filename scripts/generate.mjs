// Regenerates src/generated/openapi.ts from spec/openapi.json.
//
// Only the v0.1 surface is generated: the spec is first narrowed to the
// operations listed in V01_OPERATIONS (plus every schema they reference and
// the webhook payloads), so the published type declarations stay small and
// nothing outside the supported surface leaks into the public types.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const specPath = resolve(root, 'spec/openapi.json');
const outPath = resolve(root, 'src/generated/openapi.ts');

export const V01_OPERATIONS = [
  'calls.create',
  'calls.list',
  'calls.get',
  'calls.hangup',
  'calls.transfer',
  'calls.record.start',
  'calls.record.stop',
  'calls.speak',
  'calls.play',
  'calls.sendDtmf',
  'numbers.search',
  'numbers.buy',
  'numbers.list',
  'numbers.get',
  'numbers.assignApplication',
  'applications.list',
  'applications.create',
  'applications.get',
  'applications.update',
  'applications.delete',
  'aiProviders.list',
  'aiIntegrations.list',
  'aiIntegrations.create',
  'aiIntegrations.get',
  'aiIntegrations.update',
  'aiIntegrations.bindings.list',
  'aiIntegrations.bindings.create',
  'aiIntegrations.bindings.update',
  'aiIntegrations.bindings.delete',
  'aiCalls.create',
  'aiCalls.list',
  'aiCalls.get',
  'cdrs.list',
  'cdrs.get',
  'recordings.list',
  'recordings.get',
  'transferSettings.get',
  'transferSettings.update',
];

const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'patch', 'head', 'options'];

function narrow(spec) {
  const wanted = new Set(V01_OPERATIONS);
  const found = new Set();
  const paths = {};
  for (const [path, item] of Object.entries(spec.paths)) {
    const kept = {};
    for (const [key, value] of Object.entries(item)) {
      if (HTTP_METHODS.includes(key)) {
        if (wanted.has(value.operationId)) {
          kept[key] = value;
          found.add(value.operationId);
        }
      } else {
        kept[key] = value;
      }
    }
    if (Object.keys(kept).some((k) => HTTP_METHODS.includes(k))) paths[path] = kept;
  }
  const missing = V01_OPERATIONS.filter((id) => !found.has(id));
  if (missing.length) throw new Error(`spec is missing v0.1 operations: ${missing.join(', ')}`);

  // Collect every component reachable from the kept paths and webhooks.
  const used = new Map();
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return;
    if (typeof node.$ref === 'string' && node.$ref.startsWith('#/components/')) {
      const [, , section, name] = node.$ref.split('/');
      const key = `${section}/${name}`;
      if (!used.has(key)) {
        used.set(key, [section, name]);
        visit(spec.components[section][name]);
      }
    }
    Object.values(node).forEach(visit);
  };
  visit(paths);
  visit(spec.webhooks ?? {});

  const components = {};
  for (const [section, name] of used.values()) {
    components[section] ??= {};
    components[section][name] = spec.components[section][name];
  }
  if (spec.components.securitySchemes) components.securitySchemes = spec.components.securitySchemes;

  return { ...spec, paths, components };
}

const spec = JSON.parse(await readFile(specPath, 'utf8'));
const narrowed = narrow(spec);
const ast = await openapiTS(narrowed, { alphabetize: true, defaultNonNullable: false });
const header = [
  '/**',
  ' * Types for the TryVox v0.1 API surface.',
  ' *',
  ' * Generated from spec/openapi.json by `npm run generate`. Do not edit by hand.',
  ' */',
  '',
  '',
].join('\n');
await mkdir(dirname(outPath), { recursive: true });
await writeFile(outPath, header + astToString(ast));
console.log(
  `wrote ${outPath} (${Object.keys(narrowed.paths).length} paths, ${
    Object.keys(narrowed.components.schemas ?? {}).length
  } schemas)`,
);
