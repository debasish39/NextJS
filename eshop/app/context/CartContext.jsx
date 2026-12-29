"use client";

import React, {
  useState,
  createContext,
  useContext,
  useEffect,
} from "react";
import toast from "react-hot-toast";

export const CartContext = createContext(null);

export default function CartProvider({ children }) {
  const [cartItem, setCartItem] = useState([]);

  /* ================= LOAD FROM LOCALSTORAGE (CLIENT ONLY) ================= */
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCart = localStorage.getItem("cart");
      if (storedCart) {
        setCartItem(JSON.parse(storedCart));
      }
    }
  }, []);

  /* ================= SAVE TO LOCALSTORAGE ================= */
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cartItem));
    }
  }, [cartItem]);

  /* ================= ADD TO CART ================= */
  const addToCart = (product, quantity = 1) => {
    const itemInCart = cartItem.find(
      (item) => item.id === product.id
    );

    if (itemInCart) {
      const updatedCart = cartItem.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + quantity,
            }
          : item
      );

      setCartItem(updatedCart);
      toast.success(`Increased quantity by ${quantity}`);
    } else {
      setCartItem([
        ...cartItem,
        { ...product, quantity },
      ]);
      toast.success(`${product.title} added to cart`);
    }
  };

  /* ================= REMOVE ================= */
  const removeFromCart = (id) => {
    const updatedCart = cartItem.filter(
      (item) => item.id !== id
    );
    setCartItem(updatedCart);
    toast.success("Removed from cart");
  };

  /* ================= INCREASE ================= */
  const increaseQty = (id) => {
    const updatedCart = cartItem.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCartItem(updatedCart);
    toast.success("Increased quantity");
  };

  /* ================= DECREASE ================= */
  const decreaseQty = (id) => {
    const updatedCart = cartItem
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCartItem(updatedCart);
    toast.success("Decreased quantity");
  };

  /* ================= CLEAR ================= */
  const clearCart = () => {
    setCartItem([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("cart");
    }
    toast.success("Cart cleared");
  };

  return (
    <CartContext.Provider
      value={{
        cartItem,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);