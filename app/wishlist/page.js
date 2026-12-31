"use client";

import Link from "next/link";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <section className="wishlist-page">

      <div className="wishlist-heading">
        <h1>My Wishlist ♥</h1>
        <p>Your favourite products are saved here.</p>
      </div>

      {wishlist.length === 0 ? (

        <div className="wishlist-empty">
          <div className="empty-heart">♡</div>

          <h2>Your Wishlist is Empty!</h2>

          <p>
            You haven't saved any products yet.
            Explore our collection and add your favourites.
          </p>

          <Link href="/#products" className="wishlist-shop-button">
            Explore Products
          </Link>
        </div>

      ) : (

        <>
          <div className="wishlist-count">
            {wishlist.length} Saved Products
          </div>

          <div className="wishlist-grid">

            {wishlist.map((product) => (

              <div className="wishlist-card" key={product.id}>

                <div className="wishlist-card-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="wishlist-card-info">

                  <p>{product.category}</p>

                  <h3>{product.name}</h3>

                  <h4>
                    Rs. {product.price.toLocaleString("en-PK")}
                  </h4>

                  <button
                    className="wishlist-add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>

                  <Link
                    href={`/${product.id}`}
                    className="wishlist-details-button"
                  >
                    View Details
                  </Link>

                  <button
                    className="wishlist-remove-button"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    Remove ♥
                  </button>

                </div>

              </div>

            ))}

          </div>
        </>

      )}

    </section>
  );
}