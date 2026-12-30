import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store/store';
import { fetchProducts } from './features/products/productsSlice';
import { CartSummary } from './features/cart/CartSummary';
import { ProductList } from './features/products/ProductList';
import styles from './App.module.css';

export function App() {
  const dispatch = useDispatch<AppDispatch>();

  const { items, loading, error } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>Mini-shop</h1>

      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}

      <div className={styles.content}>
        <ProductList products={items} />
        <CartSummary />
      </div>
    </main>
  );
}
