"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { DataProvider } from "./context/DataContext";
import CartProvider from "./context/CartContext";
import { WishlistProvider } from "./context/wishlistContext";

export default function Providers({ children }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
      <DataProvider>
        <CartProvider>
          <WishlistProvider>
            {children}
          </WishlistProvider>
        </CartProvider>
      </DataProvider>
    </ClerkProvider>
  );
}