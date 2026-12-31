const reviews = [
  {
    id: 1,
    name: "Ayesha Khan",
    location: "Lahore, Pakistan",
    rating: "★★★★★",
    review: "Amazing shopping experience! The quality is excellent and delivery was very fast.",
    initial: "A",
  },
  {
    id: 2,
    name: "Fatima Ali",
    location: "Islamabad, Pakistan",
    rating: "★★★★★",
    review: "I absolutely love my new outfit. The quality and design are exactly what I wanted.",
    initial: "F",
  },
  {
    id: 3,
    name: "Ahmed Raza",
    location: "Karachi, Pakistan",
    rating: "★★★★★",
    review: "Great products, reasonable prices and an easy shopping experience. Highly recommended!",
    initial: "A",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonial-heading">
        <span>WHAT CUSTOMERS SAY</span>
        <h2>Happy Customers</h2>
        <p>Real shopping experiences from our customers.</p>
      </div>

      <div className="testimonial-grid">

        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>

            <div className="testimonial-stars">
              {review.rating}
            </div>

            <p className="testimonial-text">
              "{review.review}"
            </p>

            <div className="testimonial-user">

              <div className="user-avatar">
                {review.initial}
              </div>

              <div>
                <h3>{review.name}</h3>
                <span>{review.location}</span>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}