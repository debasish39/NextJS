"use client";

import React, {
  createContext,
  useState,
  useEffect,
  useContext,
} from "react";
import toast from "react-hot-toast";

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  /* ================= LOAD FROM LOCALSTORAGE (CLIENT ONLY) ================= */
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wishlist");
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    }
  }, []);

  /* ================= SAVE TO LOCALSTORAGE ================= */
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );
    }
  }, [wishlist]);

  /* ================= ADD ================= */
  const addToWishlist = (product) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (exists) {
      toast("Already in Wishlist ❤️");
      return;
    }

    setWishlist([...wishlist, product]);
    toast.success("Added to Wishlist ❤️");
  };

  /* ================= REMOVE ================= */
  const removeFromWishlist = (id) => {
    setWishlist(
      wishlist.filter((item) => item.id !== id)
    );
    toast("Removed from Wishlist 💔");
  };

  /* ================= CLEAR ================= */
  const clearWishlist = () => {
    setWishlist([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("wishlist");
    }
    toast("Wishlist Cleared 🧹");
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () =>
  useContext(WishlistContext);