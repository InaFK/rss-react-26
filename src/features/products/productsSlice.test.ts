import { describe, expect, it, vi, afterEach } from 'vitest';
import reducer, { fetchProducts } from './productsSlice';
import type { Product } from './types';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 10,
  description: 'A test product',
  category: 'test',
  image: 'test.jpg',
  rating: { rate: 4, count: 10 },
};

// Reducer tests
describe('productsSlice reducers', () => {
  it('sets loading when fetching starts', () => {
    const state = reducer(undefined, fetchProducts.pending('request-id'));

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('stores products when fetching succeeds', () => {
    const state = reducer(undefined, fetchProducts.fulfilled([product], 'request-id'));

    expect(state.items).toEqual([product]);
    expect(state.loading).toBe(false);
  });

  it('stores an error when fetching fails', () => {
    const state = reducer(
      undefined,
      fetchProducts.rejected(new Error('Failed to fetch products'), 'request-id'),
    );

    expect(state.loading).toBe(false);
    expect(state.error).toBe('Failed to fetch products');
  });

  it('uses a fallback message when the rejected action has no error message', () => {
    const state = reducer(
      undefined,
      fetchProducts.rejected({ name: 'Error', message: '' }, 'request-id'),
    );

    expect(state.loading).toBe(false);
    expect(state.error).toBe('Something went wrong');
  });
});

// Async thunk tests
describe('fetchProducts thunk', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches products successfully', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([product]),
    });

    vi.stubGlobal('fetch', fetchMock);

    const extra = undefined as never;
    const result = await fetchProducts()(vi.fn(), vi.fn(), extra);

    expect(result.payload).toEqual([product]);
    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products');
  });

  it('rejects when the server responds with an error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

    const extra = undefined as never;
    const result = await fetchProducts()(vi.fn(), vi.fn(), extra);

    expect(result.type).toBe(fetchProducts.rejected.type);
  });
});
