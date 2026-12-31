import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Style<span>Cart.</span></h2>
          <p>
            Discover your perfect style with our latest fashion
            collections. Quality products, affordable prices
            and a better shopping experience.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#products">Shop</Link>
          <Link href="/#contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Service</h3>
          <Link href="/cart">My Cart</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/#contact">Help Center</Link>
          <Link href="/#contact">FAQs</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@stylecart.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Location: Lahore, Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 StyleCart. All Rights Reserved.</p>
        <p>Designed with ❤️ for Fashion Lovers</p>
      </div>
    </footer>
  );
}