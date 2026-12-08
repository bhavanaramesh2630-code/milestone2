import React from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopease-cart')) || []; }
    catch { return []; }
  });

  useEffect(() => { localStorage.setItem('shopease-cart', JSON.stringify(cart)); }, [cart]);

  const addToCart = product => setCart(current => {
    const found = current.find(item => item.id === product.id);
    return found
      ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }];
  });
  const increase = id => setCart(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  const decrease = id => setCart(current => current.flatMap(item =>
    item.id !== id ? [item] : item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []
  ));
  const remove = id => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ cart, addToCart, increase, decrease, remove, clearCart, itemCount, total }), [cart, itemCount, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}