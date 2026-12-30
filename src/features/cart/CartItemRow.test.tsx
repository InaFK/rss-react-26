import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import cartReducer, { addToCart } from './cartSlice';
import productsReducer from '../products/productsSlice';
import { CartItemRow } from './CartItemRow';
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

function renderCartItem() {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      products: productsReducer,
    },
  });

  store.dispatch(addToCart(product.id));

  return {
    store,
    ...render(
      <Provider store={store}>
        <CartItemRow item={{ ...product, quantity: 1 }} />
      </Provider>,
    ),
  };
}

describe('CartItemRow', () => {
  it('increases quantity when the plus button is clicked', async () => {
    const user = userEvent.setup();
    const { store } = renderCartItem();

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity of Test product',
      }),
    );

    expect(store.getState().cart.items).toEqual([{ productId: 1, quantity: 2 }]);
  });
  it('decreases quantity when the minus button is clicked', async () => {
    const user = userEvent.setup();
    const { store } = renderCartItem();

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity of Test product',
      }),
    );

    expect(store.getState().cart.items).toEqual([]);
  });

  it('removes the item when Remove is clicked', async () => {
    const user = userEvent.setup();
    const { store } = renderCartItem();

    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(store.getState().cart.items).toEqual([]);
  });
});
