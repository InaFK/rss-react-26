import { useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal } from './cartSelectors';
import { CartItemRow } from './CartItemRow';
import styles from './CartSummary.module.css';

export function CartSummary() {
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <section className={styles.cart} aria-label="Shopping cart">
      <h2 className={styles.title}>Shopping cart ({cartCount})</h2>

      {cartItems.length === 0 ? (
        <p className={styles.empty}>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => <CartItemRow key={item.id} item={item} />)
      )}

      <p className={styles.total}>Total: ${cartTotal.toFixed(2)}</p>
    </section>
  );
}
