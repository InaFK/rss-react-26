import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { removeFromCart, updateQuantity } from './cartSlice';
import type { CartItemWithProduct } from './cartSelectors';
import styles from './CartItemRow.module.css';

type CartItemRowProps = {
  item: CartItemWithProduct;
};

export function CartItemRow({ item }: CartItemRowProps) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <article className={styles.row}>
      <h3 className={styles.productTitle}>{item.title}</h3>

      <p className={styles.price}>Price: ${item.price.toFixed(2)}</p>

      <div className={styles.controls}>
        <span>Quantity: {item.quantity}</span>

        <button
          className={styles.button}
          onClick={() =>
            dispatch(
              updateQuantity({
                productId: item.id,
                quantity: item.quantity - 1,
              }),
            )
          }
          aria-label={`Decrease quantity of ${item.title}`}
        >
          -
        </button>

        <button
          className={styles.button}
          onClick={() =>
            dispatch(
              updateQuantity({
                productId: item.id,
                quantity: item.quantity + 1,
              }),
            )
          }
          aria-label={`Increase quantity of ${item.title}`}
        >
          +
        </button>

        <button className={styles.removeButton} onClick={() => dispatch(removeFromCart(item.id))}>
          Remove
        </button>
      </div>
    </article>
  );
}
