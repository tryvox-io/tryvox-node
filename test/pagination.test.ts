import { describe, expect, it } from 'vitest';
import { CursorPage, HasMorePage, Page } from '../src/index.js';
import { makeClient, mockFetch } from './helpers.js';

describe('page-numbered lists', () => {
  it('auto-paginates with for await, carrying filters forward', async () => {
    const { fetch, requests } = mockFetch(
      { body: { data: [{ uuid: '1' }, { uuid: '2' }], meta: { page: 1, per_page: 2, total: 5 } } },
      { body: { data: [{ uuid: '3' }, { uuid: '4' }], meta: { page: 2, per_page: 2, total: 5 } } },
      { body: { data: [{ uuid: '5' }], meta: { page: 3, per_page: 2, total: 5 } } },
    );
    const client = makeClient(fetch);
    const seen: string[] = [];
    for await (const cdr of client.cdrs.list({ per_page: 2, call_direction: 'inbound' })) {
      seen.push(cdr.uuid);
    }
    expect(seen).toEqual(['1', '2', '3', '4', '5']);
    expect(requests.map((r) => Object.fromEntries(r.url.searchParams))).toEqual([
      { per_page: '2', call_direction: 'inbound' },
      { per_page: '2', call_direction: 'inbound', page: '2' },
      { per_page: '2', call_direction: 'inbound', page: '3' },
    ]);
  });

  it('returns a page object with meta, totalPages and manual paging', async () => {
    const { fetch } = mockFetch(
      { body: { data: [{ id: 'a' }], meta: { page: 1, per_page: 1, total: 2 } } },
      { body: { data: [{ id: 'b' }], meta: { page: 2, per_page: 1, total: 2 } } },
    );
    const page = await makeClient(fetch).recordings.list({ per_page: 1 });
    expect(page).toBeInstanceOf(Page);
    expect(page.totalPages).toBe(2);
    expect(page.hasNextPage()).toBe(true);
    const next = await page.getNextPage();
    expect(next.data).toEqual([{ id: 'b' }]);
    expect(next.hasNextPage()).toBe(false);
    await expect(next.getNextPage()).rejects.toThrow(/No next page/);
  });

  it('stops on an empty page even if total disagrees', async () => {
    const { fetch, requests } = mockFetch({
      body: { data: [], meta: { page: 1, per_page: 20, total: 40 } },
    });
    const items = await makeClient(fetch).numbers.list().toArray();
    expect(items).toEqual([]);
    expect(requests).toHaveLength(1);
  });

  it('iterates pages with iterPages()', async () => {
    const { fetch } = mockFetch(
      { body: { data: [{ id: 'a' }], meta: { page: 1, per_page: 1, total: 2 } } },
      { body: { data: [{ id: 'b' }], meta: { page: 2, per_page: 1, total: 2 } } },
    );
    const first = await makeClient(fetch).applications.list({ per_page: 1 });
    const pages = [];
    for await (const p of first.iterPages()) pages.push(p.meta.page);
    expect(pages).toEqual([1, 2]);
  });

  it('toArray(limit) stops fetching once it has enough', async () => {
    const { fetch, requests } = mockFetch({
      body: { data: [{ uuid: '1' }, { uuid: '2' }], meta: { page: 1, per_page: 2, total: 100 } },
    });
    const items = await makeClient(fetch).cdrs.list({ per_page: 2 }).toArray(2);
    expect(items).toHaveLength(2);
    expect(requests).toHaveLength(1);
  });

  it('is lazy: nothing is sent until awaited or iterated', async () => {
    const { fetch, requests } = mockFetch({
      body: { data: [], meta: { page: 1, per_page: 20, total: 0 } },
    });
    const pending = makeClient(fetch).cdrs.list();
    expect(requests).toHaveLength(0);
    await pending;
    await pending;
    expect(requests).toHaveLength(1);
  });
});

describe('number search (has_more)', () => {
  it('follows has_more', async () => {
    const { fetch, requests } = mockFetch(
      { body: { data: [{ e164: '+1' }], meta: { page: 1, per_page: 1, has_more: true } } },
      { body: { data: [{ e164: '+2' }], meta: { page: 2, per_page: 1, has_more: false } } },
    );
    const first = await makeClient(fetch).numbers.search({ country: 'IN', per_page: 1 });
    expect(first).toBeInstanceOf(HasMorePage);
    expect(first.hasNextPage()).toBe(true);
    const all = [];
    for await (const n of first) all.push(n.e164);
    expect(all).toEqual(['+1', '+2']);
    expect(requests).toHaveLength(2);
    expect(Object.fromEntries(requests[1]!.url.searchParams)).toEqual({
      country: 'IN',
      per_page: '1',
      page: '2',
    });
  });
});

describe('AI calls (cursor)', () => {
  it('follows next_cursor and stops when it is absent', async () => {
    const { fetch, requests } = mockFetch(
      { body: { data: { data: [{ conversation_id: 'a' }], next_cursor: 'c2' } } },
      { body: { data: { data: [{ conversation_id: 'b' }], next_cursor: '' } } },
    );
    const ids: string[] = [];
    for await (const call of makeClient(fetch).aiCalls.list({ status: 'completed' })) {
      ids.push(call.conversation_id);
    }
    expect(ids).toEqual(['a', 'b']);
    expect(Object.fromEntries(requests[1]!.url.searchParams)).toEqual({
      status: 'completed',
      cursor: 'c2',
    });
  });

  it('returns a CursorPage', async () => {
    const { fetch } = mockFetch({ body: { data: { data: [] } } });
    const page = await makeClient(fetch).aiCalls.list();
    expect(page).toBeInstanceOf(CursorPage);
    expect(page.nextCursor).toBeUndefined();
  });
});
