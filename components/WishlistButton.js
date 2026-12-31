"use client";

import { useWishlist } from "../context/WishlistContext";

export default function WishlistButton({ product }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  const saved = isWishlisted(product.id);

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <button
      onClick={handleWishlist}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      style={{
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: "50%",
        width: "38px",
        height: "38px",
        cursor: "pointer",
        fontSize: "21px",
        color: saved ? "#e63946" : "#555",
      }}
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}