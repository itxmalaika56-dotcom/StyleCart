"use client";

import { useState } from "react";

export default function OrdersPage() {

  const [orders, setOrders] = useState([
    {
      id: "SC101",
      customer: "Ali Ahmed",
      email: "ali@gmail.com",
      product: "Elegant Summer Dress",
      amount: 2500,
      date: "2026-12-28",
      status: "Pending",
    },
    {
      id: "SC102",
      customer: "Sara Khan",
      email: "sara@gmail.com",
      product: "Classic Handbag",
      amount: 3500,
      date: "2026-12-27",
      status: "Processing",
    },
    {
      id: "SC103",
      customer: "Ahmed Raza",
      email: "ahmed@gmail.com",
      product: "Men Casual T-Shirt",
      amount: 1800,
      date: "2026-12-26",
      status: "Delivered",
    },
  ]);

  // Update Order Status
  function updateStatus(id, newStatus) {

    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );

  }

  // Delete Order
  function deleteOrder(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (confirmDelete) {

      setOrders((prev) =>
        prev.filter((order) => order.id !== id)
      );

    }

  }

  return (

    <div className="orders-page">

      {/* Header */}

      <div className="orders-header">

        <div>
          <h1>Orders Management</h1>
          <p>Manage and track customer orders.</p>
        </div>

      </div>


      {/* Statistics */}

      <div className="order-stats">

        <div className="order-stat-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-stat-card">
          <span>Pending</span>
          <h2>
            {orders.filter((o) => o.status === "Pending").length}
          </h2>
        </div>

        <div className="order-stat-card">
          <span>Processing</span>
          <h2>
            {orders.filter((o) => o.status === "Processing").length}
          </h2>
        </div>

        <div className="order-stat-card">
          <span>Delivered</span>
          <h2>
            {orders.filter((o) => o.status === "Delivered").length}
          </h2>
        </div>

      </div>


      {/* Orders Table */}

      <div className="orders-table-container">

        <h2>All Customer Orders</h2>

        <table className="orders-table">

          <thead>

            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {orders.length > 0 ? (

              orders.map((order) => (

                <tr key={order.id}>

                  <td>#{order.id}</td>

                  <td>{order.customer}</td>

                  <td>{order.email}</td>

                  <td>{order.product}</td>

                  <td>Rs. {order.amount}</td>

                  <td>{order.date}</td>

                  <td>

                    <select
                      className={`order-status ${order.status.toLowerCase()}`}
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                    >

                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>

                    </select>

                  </td>

                  <td>

                    <button
                      className="delete-order"
                      onClick={() => deleteOrder(order.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No orders available.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}