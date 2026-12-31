"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import { useCart } from "../context/CartContext";
import WishlistButton from "./WishlistButton";


export default function Products() {
  const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (data.success) {
        const activeProducts = data.products
          .filter((product) => product.status === "Active")
          .map((product) => ({
            ...product,
            price: Number(product.price),
            stock: Number(product.stock),
          }));

        setProducts(activeProducts);
      }
    } catch (error) {
      console.error("Products fetch error:", error);
    } finally {
      setLoading(false);
    }
  }

  fetchProducts();
}, []);
  const { addToCart, cartCount } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Search and category filtering
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Price sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section className="products" id="products">

      <h2 className="section-title">
        Featured Products
      </h2>

      <p className="products-subtitle">
        Find your favourite products from our collection.
      </p>

      {/* Product Filters */}
      <div className="product-filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Women's Fashion">Women's Fashion</option>
          <option value="Men's Fashion">Men's Fashion</option>
          <option value="Shoes">Shoes</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      {/* Products Grid */}
      <div className="product-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              {/* Product Image and Wishlist */}
              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="wishlist-position">
                  <WishlistButton product={product} />
                </div>

              </div>

              {/* Product Information */}
              <div className="product-info">

                <p>{product.category}</p>

                <h3>{product.name}</h3>

                <h4>
                  Rs. {product.price.toLocaleString("en-PK")}
                </h4>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>

                <Link
                  href={`/${product.id}`}
                  className="view-details-button"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))

        ) : (

          <div className="no-products">
            <h3>No Products Found!</h3>
            <p>Try searching with another product name.</p>
          </div>

        )}

      </div>

      {/* Cart Count */}
      <p className="cart-message">
        Total Items in Cart: {cartCount}
      </p>

    </section>
  );
}