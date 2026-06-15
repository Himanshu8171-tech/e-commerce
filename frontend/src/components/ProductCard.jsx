import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAdd = async () => {
    if (!user) {
      toast.error('Please login to add to cart');
      return;
    }
    await addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className={styles.card}>
      <Link to={`/product/${product._id}`}>
      <img src={product.imageUrl} alt={product.name} className={styles.img} />
      </Link>
      <div className={styles.body}>
        <Link to={`/product/${product._id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <p className={styles.category}>{product.category}</p>
        <div className={styles.rating}>
          {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          <span> ({product.rating})</span>
        </div>
        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <button onClick={handleAdd} className={styles.addBtn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
