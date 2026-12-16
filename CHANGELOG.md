# Changelog

All notable changes to this package are documented here. This project follows
[Semantic Versioning](https://semver.org).

## 0.1.0 - 2026-12-16

First release.

- Client for the v0.1 API surface: calls (create, list, get, hangup, transfer,
  record start/stop, speak, play, sendDtmf), numbers (search, buy, list, get,
  assignApplication), applications (CRUD), AI providers, AI integrations and
  their number bindings, AI calls, call records, recordings and transfer
  settings.
- Auto-pagination with `for await` for page-numbered, `has_more` and cursor
  lists, plus page objects for manual paging.
- Typed errors (`TryVoxError`, `APIError` and subclasses) that work with
  `instanceof` across the ESM and CommonJS builds.
- Retries with exponential backoff and `Retry-After`; POST and PATCH are never
  retried on a 5xx or connection failure.
- Webhook verification and typed events for Node buffers and Fetch requests,
  including the legacy `X-Webhook-Signature`.
- VoxML builder and validator for all eleven verbs.
- Types generated from the OpenAPI spec.
