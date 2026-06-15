import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      api.get('/cart').then((res) => setCart(res.data)).catch(() => setCart([]));
    } else {
      setCart([]);
    }
  }, [user]);

  const addToCart = async (product) => {
    const res = await api.post('/cart/add', {
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    setCart(res.data);
  };

  const updateQty = async (productId, quantity) => {
    const res = await api.put('/cart/update', { productId, quantity });
    setCart(res.data);
  };

  const removeItem = async (productId) => {
    const res = await api.delete(`/cart/remove/${productId}`);
    setCart(res.data);
  };

  const clearCart = async () => {
    await api.delete('/cart/clear');
    setCart([]);
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, updateQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
