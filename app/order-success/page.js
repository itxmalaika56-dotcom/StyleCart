"use client";

import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <section className="order-success-page">
      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with StyleCart.
          Your order has been received successfully.
        </p>

        <div className="success-details">
          <p>🎉 Thank you for choosing us!</p>
          <p>📦 Your order is being processed.</p>
          <p>🚚 We will prepare your order soon.</p>
        </div>

        <div className="success-buttons">
          <Link href="/#products" className="continue-shopping">
            Continue Shopping
          </Link>

          <Link href="/account" className="view-account">
            My Account
          </Link>
        </div>

      </div>
    </section>
  );
}