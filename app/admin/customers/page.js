"use client";

import { useState, useEffect } from "react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  // Database se customers fetch karna
  const fetchCustomers = async () => {
    try {
      const response = await fetch("/api/customers");
      const data = await response.json();

      if (data.success) {
        setCustomers(
          data.customers.map((customer) => ({
            ...customer,
            date: customer.created_at
              ? new Date(customer.created_at).toISOString().split("T")[0]
              : "",
          }))
        );
      }
    } catch (error) {
      console.error("Customers fetch error:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Customer delete karna
  const deleteCustomer = async (id) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      try {
        const response = await fetch("/api/customers", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        });

        const data = await response.json();

        if (data.success) {
          fetchCustomers();
          alert("Customer deleted successfully!");
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error(error);
        alert("Delete failed!");
      }
    }
  };

  // Customer status change karna
  const toggleStatus = async (customer) => {
    const newStatus =
      customer.status === "Active" ? "Inactive" : "Active";

    try {
      const response = await fetch("/api/customers", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: customer.id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          status: newStatus,
        }),
      });

      const data = await response.json();

      if (data.success) {
        fetchCustomers();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Status update failed!");
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customers-page">
      <div className="admin-header">
        <h1>Customers Management</h1>
        <p>Manage all your registered customers</p>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Customers</h3>
          <h2>{customers.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Active Customers</h3>
          <h2>{customers.filter((c) => c.status === "Active").length}</h2>
        </div>

        <div className="stat-card">
          <h3>Inactive Customers</h3>
          <h2>{customers.filter((c) => c.status === "Inactive").length}</h2>
        </div>
      </div>

      <div className="products-section">
        <div className="products-header">
          <h2>All Customers</h2>

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.date}</td>

                  <td>
                    <button
                      className={
                        customer.status === "Active"
                          ? "status-delivered"
                          : "status-cancelled"
                      }
                      onClick={() => toggleStatus(customer)}
                    >
                      {customer.status}
                    </button>
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteCustomer(customer.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="7">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}