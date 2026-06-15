import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './AdminRoute.module.css';

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (!user.isAdmin) {
    return (
      <div className={styles.denied}>
        <div className={styles.icon}>🔒</div>
        <h2>Access Denied</h2>
        <p>You don't have permission to view this page.</p>
        <p className={styles.sub}>Only administrators can access the Admin Panel.</p>
        <a href="/" className={styles.homeBtn}>Go to Home</a>
      </div>
    );
  }

  return children;
}
