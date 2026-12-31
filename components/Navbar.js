"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [customer, setCustomer] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const { cartCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    async function checkLogin() {
      try {
        const response = await fetch("/api/me");
        const data = await response.json();

        if (data.success) {
          setCustomer(data.customer);
        }
      } catch (error) {
        console.error("Login Check Error:", error);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkLogin();
  }, []);

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link href="/" className="logo">
        StyleCart<span>.</span>
      </Link>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/#categories">Categories</Link>
        <Link href="/#products">Shop</Link>
        <Link href="/#contact">Contact</Link>
      </div>

      {/* Navbar Actions */}
      <div className="nav-actions">

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Wishlist */}
        <Link
          href="/wishlist"
          className="nav-icon-btn"
          title="Wishlist"
        >
          ♥
          <span>({wishlist.length})</span>
        </Link>

        {/* Dynamic Account */}
        {!checkingAuth && (
          customer ? (
            <Link
              href="/account"
              className="nav-icon-btn"
              title="My Account"
            >
              ♙ My Account
            </Link>
          ) : (
            <div className="nav-auth-links">
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </div>
          )
        )}

        {/* Cart */}
        <Link href="/cart" className="cart-btn">
          🛒 Cart ({cartCount})
        </Link>

      </div>

    </nav>
  );
}

