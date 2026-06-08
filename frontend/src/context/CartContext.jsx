import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('cartItems')) || []
  );

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const syncCartState = async () => {
      try {
        await axios.post('/api/telemetry/cart-state', {
          active: cartItems.length > 0,
        });
      } catch (error) {
        console.error('Unable to sync cart metrics', error);
      }
    };

    syncCartState();
  }, [cartItems]);

  const addToCart = (product) => {
    const existItem = cartItems.find(x => x._id === product._id);

    if (existItem) {
      setCartItems(cartItems.map(x => x._id === product._id ? { ...x, qty: x.qty + 1 } : x));
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(x => x._id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(x => x._id === id ? { ...x, qty } : x));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
