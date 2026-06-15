import { useEffect, useState } from 'react';
import api from '../api/axios';
import styles from './Orders.module.css';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders')
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className={styles.loading}>Loading orders...</div>;

  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📦</div>
        <h2>No orders yet</h2>
        <p>Your order history will appear here.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.title}>My Orders</h2>
        {orders.map((order) => (
          <div key={order._id} className={styles.order}>
            <div className={styles.orderHeader}>
              <div>
                <p className={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className={styles.date}>{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div className={styles.right}>
                <span className={`${styles.status} ${styles[order.status.toLowerCase()]}`}>
                  {order.status}
                </span>
                <p className={styles.total}>${order.total.toFixed(2)}</p>
              </div>
            </div>
            <p className={styles.address}>📍 {order.address}</p>
            <div className={styles.items}>
              {order.items.map((item, i) => (
                <div key={i} className={styles.item}>
                  <img src={item.image} alt={item.name} className={styles.itemImg} />
                  <div>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemMeta}>Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
