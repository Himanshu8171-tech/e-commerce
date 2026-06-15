import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    if (!user) { navigate('/login'); return; }
    await addToCart(product);
    toast.success('Added to cart!');
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;
  if (!product) return <div className={styles.loading}>Product not found</div>;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <img src={product.imageUrl} alt={product.name} className={styles.img} />
        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h1 className={styles.name}>{product.name}</h1>
          <div className={styles.rating}>
            {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
            <span> {product.rating} out of 5</span>
          </div>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.desc}>{product.description}</p>
          <p className={styles.stock}>
            {product.stock > 0 ? (
              <span className={styles.inStock}>In Stock ({product.stock} available)</span>
            ) : (
              <span className={styles.outStock}>Out of Stock</span>
            )}
          </p>
          <button
            onClick={handleAdd}
            className={styles.addBtn}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
