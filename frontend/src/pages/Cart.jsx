import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import styles from './Cart.module.css';

export default function Cart() {
  const { cart, cartTotal, updateQty, removeItem, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();

  const handleOrder = async () => {
    if (!address.trim()) { toast.error('Please enter a delivery address'); return; }
    setPlacing(true);
    try {
      await api.post('/orders', { items: cart, total: cartTotal, address });
      await clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
        <Link to="/" className={styles.shopBtn}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.items}>
          <h2 className={styles.title}>Shopping Cart ({cart.length} items)</h2>
          {cart.map((item) => (
            <div key={item.productId} className={styles.item}>
              <img src={item.image} alt={item.name} className={styles.itemImg} />
              <div className={styles.itemInfo}>
                <p className={styles.itemName}>{item.name}</p>
                <p className={styles.itemPrice}>${item.price.toFixed(2)} each</p>
              </div>
              <div className={styles.qtyControl}>
                <button onClick={() => updateQty(item.productId, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item.productId, item.quantity + 1)}>+</button>
              </div>
              <p className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</p>
              <button onClick={() => removeItem(item.productId)} className={styles.removeBtn}>✕</button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h3>Order Summary</h3>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span className={styles.free}>FREE</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.total}`}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter delivery address..."
            className={styles.addressInput}
            rows={3}
          />
          <button onClick={handleOrder} className={styles.orderBtn} disabled={placing}>
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
