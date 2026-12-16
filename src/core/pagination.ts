import type { components } from '../generated/openapi.js';

type PaginationMeta = components['schemas']['PaginationMeta'];
type InventoryMeta = components['schemas']['InventoryMeta'];

export type Query = Record<string, unknown>;

/** Fetches one page for the given query. */
export type PageFetcher<P> = (query: Query) => Promise<P>;

/**
 * Behaviour shared by every page type: the items on the page, whether another
 * page exists, fetching it, and iterating every item from this page onwards.
 */
export abstract class BasePage<Item> implements AsyncIterable<Item> {
  /** The items on this page. */
  readonly data: Item[];
  /** The query that produced this page. */
  readonly query: Query;
  #fetch: PageFetcher<BasePage<Item>>;

  protected constructor(data: Item[], query: Query, fetch: PageFetcher<BasePage<Item>>) {
    this.data = data;
    this.query = query;
    this.#fetch = fetch;
  }

  /** True when another page can be fetched with {@link getNextPage}. */
  abstract hasNextPage(): boolean;

  /** The query for the next page, or null when this is the last page. */
  protected abstract nextPageQuery(): Query | null;

  /** Fetches the next page. Throws when {@link hasNextPage} is false. */
  async getNextPage(): Promise<this> {
    const query = this.hasNextPage() ? this.nextPageQuery() : null;
    if (!query) throw new Error('No next page: check hasNextPage() before calling getNextPage().');
    return (await this.#fetch(query)) as this;
  }

  /** Iterates this page and every page after it. */
  async *iterPages(): AsyncGenerator<this, void, undefined> {
    yield this;
    if (!this.hasNextPage()) return;
    let page = await this.getNextPage();
    for (;;) {
      yield page;
      if (!page.hasNextPage()) return;
      page = await page.getNextPage();
    }
  }

  /** Iterates every item on this page and on every page after it. */
  async *[Symbol.asyncIterator](): AsyncIterator<Item> {
    for await (const page of this.iterPages()) {
      for (const item of page.data) yield item;
    }
  }
}

/**
 * A page-numbered list (`meta.page`, `meta.per_page`, `meta.total`).
 * The API never sends `total_pages`; it is derived here.
 */
export class Page<Item> extends BasePage<Item> {
  readonly meta: PaginationMeta;

  constructor(data: Item[], meta: PaginationMeta, query: Query, fetch: PageFetcher<Page<Item>>) {
    super(data, query, fetch as PageFetcher<BasePage<Item>>);
    this.meta = meta;
  }

  /** ceil(total / per_page). */
  get totalPages(): number {
    const { total, per_page } = this.meta;
    return per_page > 0 ? Math.ceil(total / per_page) : 0;
  }

  hasNextPage(): boolean {
    const { page, per_page, total } = this.meta;
    return this.data.length > 0 && per_page > 0 && page * per_page < total;
  }

  protected nextPageQuery(): Query | null {
    return { ...this.query, page: this.meta.page + 1, per_page: this.meta.per_page };
  }
}

/** A page-numbered list without a total (`meta.has_more`), used by number search. */
export class HasMorePage<Item> extends BasePage<Item> {
  readonly meta: InventoryMeta;

  constructor(
    data: Item[],
    meta: InventoryMeta,
    query: Query,
    fetch: PageFetcher<HasMorePage<Item>>,
  ) {
    super(data, query, fetch as PageFetcher<BasePage<Item>>);
    this.meta = meta;
  }

  hasNextPage(): boolean {
    return this.meta.has_more === true && this.data.length > 0;
  }

  protected nextPageQuery(): Query | null {
    return { ...this.query, page: this.meta.page + 1, per_page: this.meta.per_page };
  }
}

/** A cursor-paged list (`next_cursor`), used by AI calls. */
export class CursorPage<Item> extends BasePage<Item> {
  /** Pass as `cursor` to get the next page. Absent on the last page. */
  readonly nextCursor: string | undefined;

  constructor(
    data: Item[],
    nextCursor: string | undefined,
    query: Query,
    fetch: PageFetcher<CursorPage<Item>>,
  ) {
    super(data, query, fetch as PageFetcher<BasePage<Item>>);
    this.nextCursor = nextCursor || undefined;
  }

  hasNextPage(): boolean {
    return this.nextCursor !== undefined && this.data.length > 0;
  }

  protected nextPageQuery(): Query | null {
    return this.nextCursor ? { ...this.query, cursor: this.nextCursor } : null;
  }
}

/**
 * Returned by every paginated `list()`.
 *
 * - `await` it to get the first page (a {@link Page}, {@link HasMorePage} or {@link CursorPage}).
 * - `for await` over it to iterate every item across all pages; the next page
 *   is fetched only when the current one is used up.
 *
 * The request is sent lazily, on the first `await` or iteration.
 */
export class PagePromise<P extends BasePage<Item>, Item>
  implements PromiseLike<P>, AsyncIterable<Item>
{
  #load: () => Promise<P>;
  #promise: Promise<P> | undefined;

  constructor(load: () => Promise<P>) {
    this.#load = load;
  }

  #start(): Promise<P> {
    this.#promise ??= this.#load();
    return this.#promise;
  }

  then<R1 = P, R2 = never>(
    onfulfilled?: ((value: P) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): Promise<R1 | R2> {
    return this.#start().then(onfulfilled, onrejected);
  }

  catch<R = never>(onrejected?: ((reason: unknown) => R | PromiseLike<R>) | null): Promise<P | R> {
    return this.#start().catch(onrejected);
  }

  finally(onfinally?: (() => void) | null): Promise<P> {
    return this.#start().finally(onfinally);
  }

  /** Iterates every item across all pages. */
  async *[Symbol.asyncIterator](): AsyncIterator<Item> {
    const first = await this.#start();
    yield* first;
  }

  /**
   * Collects items across pages into an array. Stops after `limit` items when
   * given; without a limit it reads every page, so use it on bounded lists.
   */
  async toArray(limit?: number): Promise<Item[]> {
    const items: Item[] = [];
    if (limit !== undefined && limit <= 0) return items;
    for await (const item of this) {
      items.push(item);
      if (limit !== undefined && items.length >= limit) break;
    }
    return items;
  }

  get [Symbol.toStringTag](): string {
    return 'PagePromise';
  }
}
