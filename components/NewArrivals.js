"use client";

import { useCart } from "../context/CartContext";
import Link from "next/link";

const newProducts = [
  {
    id: 5,
    name: "Elegant Party Dress",
    price: 3500,
    oldPrice: 4500,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
  },
  {
    id: 6,
    name: "Premium Men's Jacket",
    price: 4200,
    oldPrice: 5500,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  {
    id: 7,
    name: "Luxury Handbag",
    price: 2900,
    oldPrice: 3800,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
  {
    id: 8,
    name: "Classic White Sneakers",
    price: 3000,
    oldPrice: 4000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

export default function NewArrivals() {
  const { addToCart } = useCart();

  return (
    <section className="new-arrivals">

      <div className="arrival-heading">
        <span>JUST LANDED</span>
        <h2>New Arrivals</h2>
        <p>Discover our latest collection and upgrade your style.</p>
      </div>

      <div className="arrival-grid">

        {newProducts.map((product) => (
          <div className="arrival-card" key={product.id}>

            <div className="arrival-image">

              <span className="new-badge">NEW</span>

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            <div className="arrival-info">

              <h3>{product.name}</h3>

              <div className="arrival-price">
                <strong>Rs. {product.price}</strong>
                <del>Rs. {product.oldPrice}</del>
              </div>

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