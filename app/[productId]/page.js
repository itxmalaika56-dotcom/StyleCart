"use client";

import { useParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";


function ProductDetailsContent() {
  const params = useParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
const [productLoading, setProductLoading] = useState(true);

useEffect(() => {
  async function fetchProduct() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (data.success) {
        const foundProduct = data.products.find(
          (item) => item.id === Number(params.productId)
        );

        if (foundProduct) {
          setProduct({
            ...foundProduct,
            price: Number(foundProduct.price),
          });
        }
      }
    } catch (error) {
      console.error("Product fetch error:", error);
    } finally {
      setProductLoading(false);
    }
  }

  if (params.productId) {
    fetchProduct();
  }
}, [params.productId]);
    const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    if (!params.productId) return;

    const savedReviews = JSON.parse(
      localStorage.getItem("stylecart-reviews") || "{}"
    );

    setReviews(savedReviews[params.productId] || []);
  }, [params.productId]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();

    if (!reviewName.trim() || !reviewText.trim()) {
      alert("Please fill all review fields.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: reviewName,
      text: reviewText,
      rating: reviewRating,
      date: new Date().toLocaleDateString(),
    };

    const savedReviews = JSON.parse(
      localStorage.getItem("stylecart-reviews") || "{}"
    );

    const updatedReviews = [
      ...(savedReviews[params.productId] || []),
      newReview,
    ];

    savedReviews[params.productId] = updatedReviews;

    localStorage.setItem(
      "stylecart-reviews",
      JSON.stringify(savedReviews)
    );

    setReviews(updatedReviews);

    setReviewName("");
    setReviewText("");
    setReviewRating(5);

    alert("Thank you! Your review has been submitted.");
  };
  if (productLoading) {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      Loading product details...
    </div>
  );
}
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found!</h2>
        <Link href="/">Back to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    alert("Product added to cart successfully!");
  };

  return (
    <div className="product-details-page">

      <div className="details-breadcrumb">
        <Link href="/">Home</Link> / {product.category} / {product.name}
      </div>

      <div className="product-details-container">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">

          <p className="details-category">{product.category}</p>

          <h1>{product.name}</h1>

          <div className="details-rating">
              {reviews.length > 0 ? (
                <>
                  {"★".repeat(
                    Math.round(
                      reviews.reduce((total, review) => total + review.rating, 0) /
                      reviews.length
                    )
                  )}
                  {"☆".repeat(
                    5 -
                    Math.round(
                      reviews.reduce((total, review) => total + review.rating, 0) /
                      reviews.length
                    )
                  )}

                  <span>
                    (
                    {(
                      reviews.reduce((total, review) => total + review.rating, 0) /
                      reviews.length
                    ).toFixed(1)}
                    /5 - {reviews.length} Reviews)
                  </span>
                </>
              ) : (
                <span>No ratings yet</span>
              )}
            </div>

          <h2>
            Rs. {product.price.toLocaleString("en-PK")}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-availability">
            <span>✓</span> Available for order
          </div>

          <div className="quantity-selector">
            <span>Quantity:</span>

            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <button
            className="details-cart-button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <div className="details-extra">
            <p>🚚 Fast Delivery</p>
            <p>🔒 Secure Shopping</p>
            <p>💳 Cash on Delivery</p>
          </div>

        </div>
      </div>
            {/* CUSTOMER REVIEWS */}

      <div className="customer-reviews">

        <h2>Customer Reviews ⭐</h2>

        <div className="review-form">

          <h3>Write a Review</h3>

          <form onSubmit={handleReviewSubmit}>

            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              required
            />

            <label>Your Rating</label>

            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
            >
              <option value={5}>★★★★★ - Excellent</option>
              <option value={4}>★★★★ - Very Good</option>
              <option value={3}>★★★ - Good</option>
              <option value={2}>★★ - Average</option>
              <option value={1}>★ - Poor</option>
            </select>

            <label>Your Review</label>

            <textarea
              placeholder="Share your experience..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
            />

            <button type="submit">
              Submit Review
            </button>

          </form>

        </div>

        <div className="reviews-list">

          <h3>All Reviews ({reviews.length})</h3>

          {reviews.length === 0 ? (

            <p className="no-reviews">
              No reviews yet. Be the first to review this product!
            </p>

          ) : (

            reviews.map((review) => (

              <div className="review-card" key={review.id}>

                <div className="review-card-header">
                  <h4>{review.name}</h4>
                  <span>{review.date}</span>
                </div>

                <div className="review-stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>

                <p>{review.text}</p>

              </div>

            ))

          )}

        </div>

      </div>
    </div>
  );
}

export default function ProductDetails() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "50px", textAlign: "center" }}>
          Loading product details...
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}