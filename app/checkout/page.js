"use client";

import { useState } from "react";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      id: Date.now(),
      customer: formData,
      items: cart,
      total: totalPrice,
      date: new Date().toLocaleString(),
      status: "Order Placed",
    };

    const previousOrders = JSON.parse(
      localStorage.getItem("stylecart-orders") || "[]"
    );

    const updatedOrders = [...previousOrders, newOrder];

    localStorage.setItem(
      "stylecart-orders",
      JSON.stringify(updatedOrders)
    );

    clearCart();

    router.push("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Your Cart is Empty!</h2>
        <Link href="/#products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form onSubmit={handleSubmit}>
          <h2>Customer Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="03XXXXXXXXX"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="Enter your complete address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <label>Payment Method</label>
          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
          >
            <option>Cash on Delivery</option>
            <option>Bank Transfer</option>
          </select>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
              <span>
                Rs. {item.price * item.quantity}
              </span>
            </p>
          ))}

          <h3>
            Total: Rs. {totalPrice.toLocaleString("en-PK")}
          </h3>
        </div>
      </div>
    </div>
  );
}