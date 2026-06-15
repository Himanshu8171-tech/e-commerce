import { useState, useEffect } from 'react';
import axios from 'axios';

export default function NewLaunches() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/products/new-launches')
      .then(res => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ textAlign: 'center', padding: '60px' }}>Loading...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>🆕 New Launches</h1>
        <p style={styles.bannerSub}>Latest products from Longer Appliances</p>
      </div>

      {products.length === 0 ? (
        <p style={styles.empty}>No new launches yet. Check back soon!</p>
      ) : (
        <div style={styles.grid}>
          {products.map(p => (
            <div key={p._id} style={styles.card}>
              <div style={styles.newBadge}>NEW</div>
              <img src={p.imageUrl} alt={p.name} style={styles.img}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'; }} />
              <div style={styles.body}>
                <span style={styles.category}>{p.category}</span>
                <h3 style={styles.name}>{p.name}</h3>
                <p style={styles.brand}>{p.brand}</p>
                <p style={styles.desc}>{p.description.slice(0, 80)}...</p>
                <div style={styles.priceRow}>
                  <span style={styles.price}>₹{p.price.toLocaleString()}</span>
                  {p.originalPrice && (
                    <span style={styles.original}>₹{p.originalPrice.toLocaleString()}</span>
                  )}
                  {p.originalPrice && (
                    <span style={styles.discount}>
                      {Math.round((1 - p.price / p.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>
                <button style={styles.btn}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: '1100px', margin: '0 auto', padding: '24px 16px', fontFamily: 'Inter, sans-serif' },
  banner: { background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)', borderRadius: '16px', padding: '40px', textAlign: 'center', marginBottom: '32px' },
  bannerTitle: { color: '#fff', fontSize: '32px', fontWeight: '700', margin: '0 0 8px 0' },
  bannerSub: { color: '#bfdbfe', fontSize: '16px', margin: 0 },
  empty: { textAlign: 'center', color: '#9ca3af', padding: '60px', fontSize: '16px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { background: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden', position: 'relative', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  newBadge: { position: 'absolute', top: '12px', left: '12px', background: '#ef4444', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', zIndex: 1 },
  img: { width: '100%', height: '200px', objectFit: 'cover' },
  body: { padding: '16px' },
  category: { background: '#eff6ff', color: '#1d4ed8', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' },
  name: { fontSize: '16px', fontWeight: '600', margin: '8px 0 4px 0' },
  brand: { color: '#6b7280', fontSize: '13px', margin: '0 0 6px 0' },
  desc: { color: '#6b7280', fontSize: '13px', margin: '0 0 12px 0', lineHeight: '1.4' },
  priceRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' },
  price: { fontSize: '18px', fontWeight: '700', color: '#1d4ed8' },
  original: { fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through' },
  discount: { background: '#dcfce7', color: '#16a34a', padding: '2px 6px', borderRadius: '4px', fontSize: '12px', fontWeight: '600' },
  btn: { width: '100%', background: '#1d4ed8', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
};
