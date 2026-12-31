import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>StyleCart</h2>
        <p>Admin Panel</p>

        <nav>
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/customers">Customers</Link>
          <Link href="/admin/categories">Categories</Link>
          <Link href="/admin/settings">Settings</Link>
        </nav>

        <Link href="/" className="back-store">
          ← Back to Store
        </Link>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Admin!</p>
          </div>

          <div className="admin-profile">
            <span>🔔</span>
            <span>👤 Admin</span>
          </div>
        </header>

        {/* Statistics */}
        <section className="admin-stats">

          <div className="stat-card">
            <span>Total Sales</span>
            <h2>Rs. 125,000</h2>
            <p>Sales overview</p>
          </div>

          <div className="stat-card">
            <span>Total Orders</span>
            <h2>245</h2>
            <p>Orders received</p>
          </div>

          <div className="stat-card">
            <span>Total Products</span>
            <h2>120</h2>
            <p>Available products</p>
          </div>

          <div className="stat-card">
            <span>Total Customers</span>
            <h2>180</h2>
            <p>Registered customers</p>
          </div>

        </section>

        {/* Recent Orders */}
        <section className="recent-orders">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#SC101</td>
                <td>Ali</td>
                <td>Summer Dress</td>
                <td>Rs. 2500</td>
                <td>Delivered</td>
              </tr>

              <tr>
                <td>#SC102</td>
                <td>Sara</td>
                <td>Handbag</td>
                <td>Rs. 3500</td>
                <td>Pending</td>
              </tr>

              <tr>
                <td>#SC103</td>
                <td>Ahmed</td>
                <td>Men T-Shirt</td>
                <td>Rs. 1800</td>
                <td>Processing</td>
              </tr>
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}