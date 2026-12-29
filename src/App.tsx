import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store/store';
import { fetchProducts } from './features/products/productsSlice';

export function App() {
  const dispatch = useDispatch<AppDispatch>();

  const { items, loading, error } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <main>
      <h1>Mini-shop</h1>

      {loading && <p>Loading products...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <section>
          {items.map((product) => (
            <article key={product.id}>
              <img src={product.image} alt={product.title} width="100" />
              <h2>{product.title}</h2>
              <p>${product.price.toFixed(2)}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
