import Link from "next/link";

export default function SpecialOffers() {
  return (
    <section className="special-offers">

      <div className="offer-content">

        <span className="offer-label">
          LIMITED TIME OFFER
        </span>

        <h2>
          Upgrade Your Style
          <span> Save Up To 40% OFF!</span>
        </h2>

        <p>
          Don't miss out on our exclusive fashion deals.
          Shop your favourite styles at amazing prices.
        </p>

        <Link href="/#products" className="offer-btn">
          Shop Deals Now →
        </Link>

        <small>*Limited time offer. Terms and conditions apply.</small>

      </div>

      <div className="offer-image">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
          alt="Special fashion shopping offers"
        />

        <div className="discount-circle">
          <strong>40%</strong>
          <span>OFF</span>
        </div>
      </div>

    </section>
  );
}