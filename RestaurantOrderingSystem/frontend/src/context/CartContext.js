import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  // Load cart from AsyncStorage on mount
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem('cart_items')
      .then((raw) => {
        if (!mounted) return;
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            setItems(parsed);
          } catch (e) {
            console.warn('Failed to parse stored cart', e);
          }
        }
      })
      .catch((e) => console.warn('Failed to load cart', e));
    return () => (mounted = false);
  }, []);

  // Persist cart to AsyncStorage whenever items change
  useEffect(() => {
    AsyncStorage.setItem('cart_items', JSON.stringify(items)).catch((e) => console.warn('Failed to save cart', e));
  }, [items]);
  function addToCart(menuItem, qty = 1) {
    setItems((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) => (i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [...prev, { id: Date.now(), menuItem, quantity: qty }];
    });
  }

  function removeFromCart(menuItemId) {
    setItems((prev) => prev.filter((i) => i.menuItem.id !== menuItemId));
  }

  function clearCart() {
    setItems([]);
  }

  function updateQuantity(menuItemId, quantity) {
    setItems((prev) => prev.map((i) => (i.menuItem.id === menuItemId ? { ...i, quantity } : i)));
  }

  function getTotal() {
    return items.reduce((sum, it) => sum + Number(it.menuItem.price) * it.quantity, 0);
  }

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, updateQuantity, getTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}