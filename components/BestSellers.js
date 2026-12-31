"use client";

import { useCart } from "../context/CartContext";
import Link from "next/link";

const bestProducts = [
  {
    id: 9,
    name: "Premium Casual Outfit",
    price: 2800,
    rating: "4.9",
    reviews: 120,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    id: 10,
    name: "Classic Black Jacket",
    price: 4500,
    rating: "4.8",
    reviews: 95,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 11,
    name: "Stylish Red Sneakers",
    price: 3200,
    rating: "4.9",
    reviews: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 12,
    name: "Elegant Women's Bag",
    price: 2900,
    rating: "4.7",
    reviews: 85,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
];

export default function BestSellers() {
  const { addToCart } = useCart();

  return (
    <section className="best-sellers">

      <div className="best-heading">
        <span>CUSTOMER FAVOURITES</span>
        <h2>Our Best Sellers</h2>
        <p>Discover the products everyone is loving.</p>
      </div>

      <div className="best-grid">

        {bestProducts.map((product) => (
          <div className="best-card" key={product.id}>

            <div className="best-image">

              <span className="best-badge">
                BEST SELLER
              </span>

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            <div className="best-info">

              <h3>{product.name}</h3>

              <div className="best-rating">
                <span>★★★★★</span>
                <small>
                  {product.rating} ({product.reviews} reviews)
                </small>
              </div>

              <h4>Rs. {product.price}</h4>

              <button onClick={() => addToCart(product)}>
                Add to Cart +
              </button>
              <Link
                href={`/${product.id}`}
                className="view-details-button"
                >
                View Details
              </Link>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}