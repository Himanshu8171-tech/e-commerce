import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          🛒 ShopZone
        </Link>
        
         <Link to="/new-launches">🆕 New Launches</Link>

        <div className={styles.links}>
          <Link to="/" className={styles.link}>Home</Link>
          {user?.isAdmin && (
            <Link to="/admin" className={styles.adminLink}>⚙ Admin</Link>
          )}

          {user ? (
            <>
              <Link to="/cart" className={styles.cartBtn}>
                Cart
                {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
              </Link>
              <Link to="/orders" className={styles.link}>My Orders</Link>
              <span className={styles.greeting}>Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.link}>Login</Link>
              <Link to="/register" className={styles.signupBtn}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
