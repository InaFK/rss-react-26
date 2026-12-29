import { describe, expect, it } from 'vitest';
import cartReducer, { addToCart, removeFromCart, updateQuantity } from './cartSlice';
import type { CartItem } from './types';

describe('cartSlice - adding and removing items', () => {
  const initialState: { items: CartItem[] } = {
    items: [],
  };

  it('adds a new product to the cart', () => {
    const state = cartReducer(initialState, addToCart(1));

    expect(state.items).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('increases quantity when adding an existing product', () => {
    const state = cartReducer({ items: [{ productId: 1, quantity: 1 }] }, addToCart(1));

    expect(state.items).toEqual([{ productId: 1, quantity: 2 }]);
  });

  it('removes a product from the cart', () => {
    const state = cartReducer(
      {
        items: [
          { productId: 1, quantity: 2 },
          { productId: 2, quantity: 1 },
        ],
      },
      removeFromCart(1),
    );

    expect(state.items).toEqual([{ productId: 2, quantity: 1 }]);
  });
});

describe('cartSlice - quantity updates', () => {
  it('updates the quantity of an existing product', () => {
    const state = cartReducer(
      { items: [{ productId: 1, quantity: 1 }] },
      updateQuantity({ productId: 1, quantity: 5 }),
    );

    expect(state.items).toEqual([{ productId: 1, quantity: 5 }]);
  });

  it('removes a product when its quantity becomes zero', () => {
    const state = cartReducer(
      { items: [{ productId: 1, quantity: 2 }] },
      updateQuantity({ productId: 1, quantity: 0 }),
    );

    expect(state.items).toEqual([]);
  });

  it('does nothing when updating a product that is not in the cart', () => {
    const state = cartReducer(
      { items: [{ productId: 1, quantity: 2 }] },
      updateQuantity({ productId: 99, quantity: 5 }),
    );

    expect(state.items).toEqual([{ productId: 1, quantity: 2 }]);
  });
});
