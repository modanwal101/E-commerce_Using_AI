import { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...current, { ...product, quantity }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (id, quantity) => {
    setCart((current) => current.map((item) => (item._id === id ? { ...item, quantity } : item)).filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item._id !== id));
    toast.success('Removed from cart');
  };

  const clearCart = () => setCart([]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
