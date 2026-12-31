"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    alert("Thank you for subscribing to StyleCart!");
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <span className="newsletter-tag">STAY CONNECTED</span>

        <h2>Get 10% Off Your First Order!</h2>

        <p>
          Subscribe to our newsletter and receive updates about new
          collections, exclusive offers and latest trends.
        </p>

        <form onSubmit={handleSubscribe} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Subscribe</button>
        </form>

        <small>No spam. Unsubscribe anytime.</small>
      </div>
    </section>
  );
}