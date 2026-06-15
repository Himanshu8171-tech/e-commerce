import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const CATEGORIES = ['Fan', 'AC', 'Washing Machine', 'Refrigerator', 'TV', 'Microwave', 'Water Heater', 'Other'];

const emptyForm = {
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  category: 'Fan',
  brand: '',
  imageUrl: '',
  stock: '',
  isNewLaunch: false,
  isFeatured: false,
};

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('add'); // 'add' or 'manage'

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products', { withCredentials: true });
      setProducts(res.data);
    } catch {
      toast.error('Failed to load products');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/products', {
        ...form,
        price: Number(form.price),
        originalPrice: Number(form.originalPrice) || undefined,
        stock: Number(form.stock),
      }, { withCredentials: true });
      toast.success('Product added successfully!');
      setForm(emptyForm);
      fetchProducts();
      setActiveTab('manage');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await axios.delete(`/api/products/${id}`, { withCredentials: true });
      toast.success('Product deleted');
      fetchProducts();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleToggleNewLaunch = async (id, current) => {
    try {
      await axios.put(`/api/products/${id}`, { isNewLaunch: !current }, { withCredentials: true });
      toast.success(!current ? 'Marked as New Launch!' : 'Removed from New Launch');
      fetchProducts();
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>⚙ Admin Panel</h1>
      <p style={styles.subtitle}>Longer Appliances — Product Management</p>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={{ ...styles.tab, ...(activeTab === 'add' ? styles.activeTab : {}) }}
          onClick={() => setActiveTab('add')}
        >
          ＋ Add New Product
        </button>
        <button
          style={{ ...styles.tab, ...(activeTab === 'manage' ? styles.activeTab : {}) }}
          onClick={() => setActiveTab('manage')}
        >
          📦 Manage Products ({products.length})
        </button>
      </div>

      {/* ADD PRODUCT FORM */}
      {activeTab === 'add' && (
        <form onSubmit={handleAddProduct} style={styles.form}>
          <h2 style={styles.sectionTitle}>Add New Product</h2>

          <div style={styles.grid2}>
            <div style={styles.field}>
              <label style={styles.label}>Product Name *</label>
              <input style={styles.input} name="name" value={form.name}
                onChange={handleChange} placeholder="e.g. Longer Ceiling Fan 1200mm" required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Brand *</label>
              <input style={styles.input} name="brand" value={form.brand}
                onChange={handleChange} placeholder="e.g. Longer" required />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description *</label>
            <textarea style={styles.textarea} name="description" value={form.description}
              onChange={handleChange} placeholder="Describe the product features..." required rows={3} />
          </div>

          <div style={styles.grid3}>
            <div style={styles.field}>
              <label style={styles.label}>Price (₹) *</label>
              <input style={styles.input} name="price" type="number" value={form.price}
                onChange={handleChange} placeholder="e.g. 2999" required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Original Price (₹)</label>
              <input style={styles.input} name="originalPrice" type="number" value={form.originalPrice}
                onChange={handleChange} placeholder="e.g. 3999 (for discount)" />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Stock *</label>
              <input style={styles.input} name="stock" type="number" value={form.stock}
                onChange={handleChange} placeholder="e.g. 50" required />
            </div>
          </div>

          <div style={styles.grid2}>
            <div style={styles.field}>
              <label style={styles.label}>Category *</label>
              <select style={styles.input} name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Image URL *</label>
              <input style={styles.input} name="imageUrl" value={form.imageUrl}
                onChange={handleChange} placeholder="Paste image URL here" required />
            </div>
          </div>

          {/* Image Preview */}
          {form.imageUrl && (
            <div style={styles.previewBox}>
              <p style={styles.label}>Image Preview:</p>
              <img src={form.imageUrl} alt="preview" style={styles.previewImg}
                onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
          )}

          <div style={styles.checkboxRow}>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" name="isNewLaunch" checked={form.isNewLaunch} onChange={handleChange} />
              &nbsp;🆕 Mark as New Launch
            </label>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
              &nbsp;⭐ Mark as Featured
            </label>
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Adding...' : '＋ Add Product'}
          </button>
        </form>
      )}

      {/* MANAGE PRODUCTS */}
      {activeTab === 'manage' && (
        <div>
          <h2 style={styles.sectionTitle}>All Products</h2>
          {products.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>
              No products yet. Add your first product!
            </p>
          ) : (
            <div style={styles.productGrid}>
              {products.map(p => (
                <div key={p._id} style={styles.productCard}>
                  <img src={p.imageUrl} alt={p.name} style={styles.cardImg}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }} />
                  <div style={styles.cardBody}>
                    <div style={styles.cardTags}>
                      <span style={styles.categoryTag}>{p.category}</span>
                      {p.isNewLaunch && <span style={styles.newTag}>🆕 NEW</span>}
                    </div>
                    <h3 style={styles.cardName}>{p.name}</h3>
                    <p style={styles.cardBrand}>{p.brand}</p>
                    <p style={styles.cardPrice}>₹{p.price.toLocaleString()}
                      {p.originalPrice && (
                        <span style={styles.originalPrice}> ₹{p.originalPrice.toLocaleString()}</span>
                      )}
                    </p>
                    <p style={styles.cardStock}>Stock: {p.stock}</p>
                    <div style={styles.cardActions}>
                      <button
                        style={{ ...styles.actionBtn, background: p.isNewLaunch ? '#f59e0b' : '#10b981' }}
                        onClick={() => handleToggleNewLaunch(p._id, p.isNewLaunch)}
                      >
                        {p.isNewLaunch ? 'Remove New Launch' : 'Mark New Launch'}
                      </button>
                      <button style={{ ...styles.actionBtn, background: '#ef4444' }}
                        onClick={() => handleDelete(p._id, p.name)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: '1100px', margin: '0 auto', padding: '24px 16px', fontFamily: 'Inter, sans-serif' },
  title: { fontSize: '28px', fontWeight: '700', margin: '0 0 4px 0' },
  subtitle: { color: '#6b7280', marginBottom: '24px' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '24px' },
  tab: { padding: '10px 20px', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', background: '#f9fafb', fontWeight: '500', fontSize: '14px' },
  activeTab: { background: '#1d4ed8', color: '#fff', border: '1px solid #1d4ed8' },
  form: { background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e5e7eb' },
  sectionTitle: { fontSize: '18px', fontWeight: '600', marginBottom: '20px' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' },
  grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '500', color: '#374151' },
  input: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', outline: 'none' },
  textarea: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', outline: 'none', resize: 'vertical' },
  previewBox: { marginBottom: '16px', padding: '12px', background: '#f9fafb', borderRadius: '8px' },
  previewImg: { maxHeight: '150px', borderRadius: '8px', marginTop: '8px' },
  checkboxRow: { display: 'flex', gap: '24px', marginBottom: '20px' },
  checkboxLabel: { fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  submitBtn: { background: '#1d4ed8', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
  productGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' },
  productCard: { background: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' },
  cardImg: { width: '100%', height: '180px', objectFit: 'cover' },
  cardBody: { padding: '16px' },
  cardTags: { display: 'flex', gap: '8px', marginBottom: '8px' },
  categoryTag: { background: '#eff6ff', color: '#1d4ed8', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  newTag: { background: '#fef3c7', color: '#d97706', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  cardName: { fontSize: '15px', fontWeight: '600', margin: '0 0 4px 0' },
  cardBrand: { color: '#6b7280', fontSize: '13px', margin: '0 0 8px 0' },
  cardPrice: { fontSize: '16px', fontWeight: '700', color: '#1d4ed8', margin: '0 0 4px 0' },
  originalPrice: { fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through', fontWeight: '400' },
  cardStock: { fontSize: '13px', color: '#6b7280', margin: '0 0 12px 0' },
  cardActions: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  actionBtn: { color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '500', cursor: 'pointer' },
};
