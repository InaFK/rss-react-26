import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import cartReducer from '../cart/cartSlice';
import productsReducer from './productsSlice';
import { ProductList } from './ProductList';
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

describe('ProductList', () => {
  it('adds a product to the cart when clicked', async () => {
    const user = userEvent.setup();

    const store = configureStore({
      reducer: {
        cart: cartReducer,
        products: productsReducer,
      },
    });

    render(
      <Provider store={store}>
        <ProductList products={[product]} />
      </Provider>,
    );

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(store.getState().cart.items).toEqual([{ productId: 1, quantity: 1 }]);
  });
});
