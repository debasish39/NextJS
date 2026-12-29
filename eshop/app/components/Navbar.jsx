"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingCart,
  Home,
  Package,
  Phone,
  Mic,
  MicOff,
} from "lucide-react";
import { FaRegUserCircle } from "react-icons/fa";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineHeart } from "react-icons/ai";
import { SignedIn, SignedOut, useUser } from "@clerk/nextjs";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/wishlistContext";
import { useData } from "../context/DataContext";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Navbar({ location, onLocationChange }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useUser();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [isListening, setIsListening] = useState(false);

  const { cartItem } = useCart();
  const { wishlist } = useWishlist();
  const { search, setSearch } = useData();

  // Scroll Hide
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
        setShowBottomNav(false);
      } else {
        setShowNavbar(true);
        setShowBottomNav(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Disable body scroll
  useEffect(() => {
    document.body.style.overflow = isMobileNavOpen ? "hidden" : "auto";
  }, [isMobileNavOpen]);

  // AOS Init
  useEffect(() => {
    AOS.init({ duration: 600, once: false });
  }, []);

  // Voice Search
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearch(transcript);
      router.push("/products");
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
  };

  const navLinks = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Products", path: "/products", icon: <Package size={18} /> },
    { name: "Contact", path: "/contact", icon: <Phone size={18} /> },
    { name: "Orders", path: "/order-history", icon: <Package size={18} /> },
  ];

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 
        bg-black/80 backdrop-blur-md border-b border-red-500/40
        transition-transform duration-300
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-red-400">
            E-Shop
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`flex items-center gap-1 transition ${
                  pathname === link.path
                    ? "text-red-400 font-semibold"
                    : "text-gray-300 hover:text-red-400"
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            {/* Search */}
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && router.push("/products")
                }
                placeholder="Search..."
                className="bg-black/30 border border-red-500/40 rounded-lg px-4 py-2 text-white"
              />
              <button
                onClick={handleVoiceSearch}
                className="absolute right-2 top-2"
              >
                {isListening ? (
                  <MicOff size={18} className="text-red-400" />
                ) : (
                  <Mic size={18} className="text-gray-400" />
                )}
              </button>
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <ShoppingCart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItem.length}
              </span>
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist" className="relative">
              <AiOutlineHeart size={22} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            </Link>

            {/* Auth */}
            <SignedOut>
              <button
                onClick={() => router.push("/signin")}
                className="text-gray-300 hover:text-red-400"
              >
                <FaRegUserCircle size={22} />
              </button>
            </SignedOut>

            <SignedIn>
              {user && (
                <img
                  src={user.imageUrl}
                  alt="profile"
                  onClick={() => router.push("/profile")}
                  className="h-8 w-8 rounded-full cursor-pointer ring-2 ring-red-500"
                />
              )}
            </SignedIn>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            {isMobileNavOpen ? (
              <HiMenuAlt3
                size={28}
                className="text-gray-300 cursor-pointer"
                onClick={() => setIsMobileNavOpen(false)}
              />
            ) : (
              <HiMenuAlt1
                size={28}
                className="text-gray-300 cursor-pointer"
                onClick={() => setIsMobileNavOpen(true)}
              />
            )}
          </div>
        </div>
      </header>

      {/* ================= MOBILE BOTTOM NAV ================= */}
      <div
        className={`md:hidden fixed bottom-3 left-1/2 -translate-x-1/2
        w-[95%] max-w-md bg-black/90 backdrop-blur-xl rounded-2xl
        shadow-lg p-3 flex justify-between transition-transform
        ${showBottomNav ? "translate-y-0" : "translate-y-24"}`}
      >
        {navLinks.slice(0, 3).map((link) => (
          <Link
            key={link.name}
            href={link.path}
            className={`flex flex-col items-center text-xs ${
              pathname === link.path
                ? "text-red-400"
                : "text-gray-400"
            }`}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}

        {/* Cart Floating */}
        <Link
          href="/cart"
          className="relative bg-red-500 p-3 rounded-full -mt-6"
        >
          <ShoppingCart className="text-white" />
          <span className="absolute -top-2 -right-2 bg-white text-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartItem.length}
          </span>
        </Link>
      </div>
    </>
  );
}