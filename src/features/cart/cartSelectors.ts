import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store/store';
import type { Product } from '../products/types';

export type CartItemWithProduct = Product & {
  quantity: number;
};

export const selectCartItems = createSelector(
  [(state: RootState) => state.cart.items, (state: RootState) => state.products.items],
  (cartItems, products): CartItemWithProduct[] =>
    cartItems.flatMap((cartItem) => {
      const product = products.find((item) => item.id === cartItem.productId);

      return product ? [{ ...product, quantity: cartItem.quantity }] : [];
    }),
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0),
);
