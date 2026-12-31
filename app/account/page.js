"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useEffect, useState } from "react";

export default function AccountPage() {
  const router = useRouter();

  const { cartCount } = useCart();
  const { wishlist } = useWishlist();

  const [orders, setOrders] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAccount() {
      try {
        const response = await fetch("/api/me");
        const data = await response.json();

        if (!response.ok || !data.success) {
          router.replace("/login");
          return;
        }

        setCustomer(data.customer);

        const savedOrders = JSON.parse(
          localStorage.getItem("stylecart-orders") || "[]"
        );

        setOrders(savedOrders.reverse());

      } catch (error) {
        console.error("Account Error:", error);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }

    loadAccount();
  }, [router]);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (data.success) {
        alert("You have been logged out successfully!");
        router.push("/login");
        router.refresh();
      }

    } catch (error) {
      console.error("Logout Error:", error);
      alert("Logout failed. Please try again.");
    }
  };

  if (loading) {
    return <div className="account-page">Loading account...</div>;
  }

  if (!customer) {
    return null;
  }

  return (
    <section className="account-page">

      <div className="account-header">
        <h1>My Account</h1>
        <p>Manage your StyleCart account and shopping activities.</p>
      </div>

      <div className="account-profile">

        <div className="profile-avatar">👤</div>

        <div>
          <h2>Welcome, {customer.name}!</h2>
          <p>{customer.email}</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

      <div className="account-customer-details">

        <h2>Personal Information</h2>

        <p><strong>Name:</strong> {customer.name}</p>
        <p><strong>Email:</strong> {customer.email}</p>
        <p><strong>Phone:</strong> {customer.phone || "Not provided"}</p>

      </div>

      <div className="account-stats">

        <div className="account-stat-card">
          <span>🛒</span>
          <h2>{cartCount}</h2>
          <p>Cart Items</p>
          <Link href="/cart">View Cart →</Link>
        </div>

        <div className="account-stat-card">
          <span>❤️</span>
          <h2>{wishlist.length}</h2>
          <p>Wishlist Items</p>
          <Link href="/wishlist">View Wishlist →</Link>
        </div>

        <div className="account-stat-card">
          <span>📦</span>
          <h2>{orders.length}</h2>
          <p>My Orders</p>
          <a href="#order-history">View Orders →</a>
        </div>

      </div>

      <div className="order-history" id="order-history">

        <h2>My Order History 📦</h2>

        {orders.length === 0 ? (

          <div className="no-orders">
            <span>🛍️</span>
            <h3>No Orders Yet!</h3>
            <p>Your previous orders will appear here.</p>

            <Link href="/#products">
              Start Shopping
            </Link>
          </div>

        ) : (

          <div className="order-history-list">

            {orders.map((order) => (

              <div className="order-history-card" key={order.id}>

                <div className="order-history-top">
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p>{order.date}</p>
                  </div>

                  <span className="order-status">
                    {order.status}
                  </span>
                </div>

                <div className="order-history-products">

                  {order.items.map((item) => (
                    <p key={item.id}>
                      {item.name} × {item.quantity}
                    </p>
                  ))}

                </div>

                <div className="order-history-bottom">

                  <p>
                    Payment: {order.customer.payment}
                  </p>

                  <h3>
                    Total: Rs. {order.total.toLocaleString("en-PK")}
                  </h3>

                </div>

                <div className="order-customer">
                  <p><strong>Customer:</strong> {order.customer.name}</p>
                  <p><strong>Phone:</strong> {order.customer.phone}</p>
                  <p><strong>Address:</strong> {order.customer.address}</p>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <div className="account-links">

        <h2>Account Settings</h2>

        <Link href="/wishlist">
          <span>❤️</span>
          <div>
            <h3>My Wishlist</h3>
            <p>See your saved favourite products</p>
          </div>
          <span>→</span>
        </Link>

        <Link href="/cart">
          <span>🛍️</span>
          <div>
            <h3>Shopping Cart</h3>
            <p>View and manage your cart</p>
          </div>
          <span>→</span>
        </Link>

      </div>

    </section>
  );
}