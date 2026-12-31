import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          ✨ NEW SEASON COLLECTION
        </span>

        <h1>
          Elevate Your Style,
          <span> Define Your Look.</span>
        </h1>

        <p>
          Discover the latest fashion trends, explore unique styles
          and find your perfect look with StyleCart.
        </p>

        <div className="hero-buttons">
          <Link href="/#products" className="hero-btn">
            Shop Collection →
          </Link>

          <Link href="/#categories" className="hero-secondary-btn">
            Explore Categories
          </Link>
        </div>

        <div className="hero-features">
          <div>
            <strong>100%</strong>
            <span>Quality Products</span>
          </div>

          <div>
            <strong>Fast</strong>
            <span>Delivery Service</span>
          </div>

          <div>
            <strong>Easy</strong>
            <span>Shopping Experience</span>
          </div>
        </div>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
          alt="Latest fashion collection"
        />

        <div className="hero-floating-card">
          <span>🔥 Trending Now</span>
          <h3>New Fashion Arrivals</h3>
          <p>Discover your next favourite look.</p>
        </div>

      </div>

    </section>
  );
}