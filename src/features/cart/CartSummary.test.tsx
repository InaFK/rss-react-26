import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import cartReducer, { addToCart } from './cartSlice';
import productsReducer from '../products/productsSlice';
import { CartSummary } from './CartSummary';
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

function renderCartSummary(withItem = false) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      products: productsReducer,
    },
    preloadedState: {
      cart: { items: [] },
      products: {
        items: [product],
        loading: false,
        error: null,
      },
    },
  });

  if (withItem) {
    store.dispatch(addToCart(product.id));
  }

  return render(
    <Provider store={store}>
      <CartSummary />
    </Provider>,
  );
}

describe('CartSummary', () => {
  it('displays an empty cart message', () => {
    renderCartSummary();

    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(screen.getByText('Shopping cart (0)')).toBeInTheDocument();
  });

  it('displays cart items and the total price', () => {
    renderCartSummary(true);

    expect(screen.getByText('Test product')).toBeInTheDocument();
    expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    expect(screen.getByText('Total: $10.00')).toBeInTheDocument();
    expect(screen.getByText('Shopping cart (1)')).toBeInTheDocument();
  });
});
