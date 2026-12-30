import { describe, expect, it } from 'vitest';
import { selectCartItems, selectCartTotal } from './cartSelectors';
import type { RootState } from '../../store/store';
import type { Product } from '../products/types';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 10,
  description: 'A test product',
  category: 'test',
  image: 'test.jpg',
  rating: { rate: 4, count: 10 },
};

const createState = (cartItems: { productId: number; quantity: number }[], products: Product[]) =>
  ({
    cart: { items: cartItems },
    products: { items: products, loading: false, error: null },
  }) as RootState;

describe('cart selectors', () => {
  it('combines cart items with product details', () => {
    const state = createState([{ productId: 1, quantity: 2 }], [product]);

    expect(selectCartItems(state)).toEqual([{ ...product, quantity: 2 }]);
  });

  it('excludes cart items whose products are missing', () => {
    const state = createState([{ productId: 99, quantity: 1 }], [product]);

    expect(selectCartItems(state)).toEqual([]);
  });

  it('calculates the cart total', () => {
    const state = createState([{ productId: 1, quantity: 3 }], [product]);

    expect(selectCartTotal(state)).toBe(30);
  });
});
