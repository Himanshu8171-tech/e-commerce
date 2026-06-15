import { useState, useEffect } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import styles from './Home.module.css';

const CATEGORIES = ['All', 'Fan', 'AC', 'Washing Machine', 'Refrigerator', 'TV', 'Microwave', 'Water Heater'];

const SECTIONS = [
  { key: 'newLaunch',       label: '🆕 New Launches',      emoji: '🆕' },
  { key: 'Fan',             label: '🌀 Fans',               emoji: '🌀' },
  { key: 'AC',              label: '❄️ Air Conditioners',   emoji: '❄️' },
  { key: 'Washing Machine', label: '🧺 Washing Machines',   emoji: '🧺' },
  { key: 'Refrigerator',    label: '🧊 Refrigerators',      emoji: '🧊' },
  { key: 'TV',              label: '📺 Televisions',        emoji: '📺' },
  { key: 'Microwave',       label: '📡 Microwaves',         emoji: '📡' },
  { key: 'Water Heater',    label: '🚿 Water Heaters',      emoji: '🚿' },
];

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const res = await api.get('/products');
    setAllProducts(res.data);
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim() && category === 'All') {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    let result = allProducts;
    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    setFiltered(result);
  };

  const handleCategory = (cat) => {
    setCategory(cat);
    if (cat === 'All' && !search.trim()) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    let result = allProducts;
    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (cat !== 'All') {
      result = result.filter(p => p.category === cat);
    }
    setFiltered(result);
  };

  const handleClearSearch = () => {
    setSearch('');
    setCategory('All');
    setIsSearching(false);
  };

  // get products for each section
  const getSection = (key) => {
    if (key === 'newLaunch') return allProducts.filter(p => p.isNewLaunch);
    return allProducts.filter(p => p.category === key);
  };

  return (
    <div className={styles.page}>

      {/* Hero */}
      <div className={styles.hero}>
        <p className={styles.heroTag}>India's Trusted Home Appliance Brand</p>
        <h1>Welcome to <span className={styles.heroHighlight}>Longer Appliances</span></h1>
        <p className={styles.heroSub}>Quality electrical appliances for every Indian home</p>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search fans, AC, TV, refrigerator..."
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>
      </div>

      <div className={styles.container}>

        {/* Category Filter Buttons */}
        <div className={styles.categories}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`${styles.catBtn} ${category === cat ? styles.active : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className={styles.loading}>Loading products...</div>
        ) : isSearching ? (
          // ── SEARCH RESULTS VIEW ──
          <div>
            <div className={styles.searchResultHeader}>
              <h2 className={styles.searchResultTitle}>
                {filtered.length} results found
                {search && <span> for "<strong>{search}</strong>"</span>}
                {category !== 'All' && <span> in <strong>{category}</strong></span>}
              </h2>
              <button onClick={handleClearSearch} className={styles.clearBtn}>
                ✕ Clear Search
              </button>
            </div>
            {filtered.length === 0 ? (
              <div className={styles.empty}>No products found. Try a different search.</div>
            ) : (
              <div className={styles.grid}>
                {filtered.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        ) : (
          // ── SECTIONS VIEW ──
          <div>
            {SECTIONS.map((section) => {
              const sectionProducts = getSection(section.key);
              if (sectionProducts.length === 0) return null;
              return (
                <div key={section.key} className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>{section.label}</h2>
                    <button
                      className={styles.viewAllBtn}
                      onClick={() => {
                        if (section.key === 'newLaunch') {
                          setIsSearching(true);
                          setFiltered(allProducts.filter(p => p.isNewLaunch));
                        } else {
                          handleCategory(section.key);
                        }
                      }}
                    >
                      View All →
                    </button>
                  </div>
                  <div className={styles.grid}>
                    {sectionProducts.slice(0, 4).map((p) => (
                      <ProductCard key={p._id} product={p} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
