import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { addToCart } from '../cart/cartSlice';
import type { Product } from './types';
import styles from './ProductList.module.css';

type ProductListProps = {
  products: Product[];
};

export function ProductList({ products }: ProductListProps) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <section className={styles.products} aria-label="Products">
      {products.map((product) => (
        <article className={styles.card} key={product.id}>
          <img className={styles.image} src={product.image} alt={product.title} />
          <h2 className={styles.title}>{product.title}</h2>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <button className={styles.button} onClick={() => dispatch(addToCart(product.id))}>
            Add to cart
          </button>
        </article>
      ))}
    </section>
  );
}
