"use client";

import { useState, useEffect } from "react";

export default function CategoriesPage() {

  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
  });

  // Fetch Categories from Database
  async function fetchCategories() {
    try {
      const response = await fetch("/api/categories");
      const data = await response.json();

      if (data.success) {
        setCategories(data.categories);
      } else {
        alert("Categories load nahi ho sakin.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  // Reset Form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      status: "Active",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Add or Update Category
  const saveCategory = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter category name.");
      return;
    }

    try {
      const response = await fetch("/api/categories", {
        method: editingId !== null ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingId !== null
            ? { ...formData, id: editingId }
            : formData
        ),
      });

      const data = await response.json();

      if (data.success) {
        alert(
          editingId !== null
            ? "Category updated successfully!"
            : "Category added successfully!"
        );

        resetForm();
        fetchCategories();

      } else {
        alert(data.message || "Something went wrong.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    }
  };

  // Edit Category
  const editCategory = (category) => {
    setFormData({
      name: category.name,
      description: category.description || "",
      status: category.status,
    });

    setEditingId(category.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Category
  const deleteCategory = async (id) => {

    if (!confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      const response = await fetch("/api/categories", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Category deleted successfully!");

        if (editingId === id) {
          resetForm();
        }

        fetchCategories();

      } else {
        alert(data.message || "Delete failed.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    }
  };

  // Toggle Active / Inactive
  const toggleStatus = async (category) => {

    const updatedStatus =
      category.status === "Active" ? "Inactive" : "Active";

    try {
      const response = await fetch("/api/categories", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: category.id,
          name: category.name,
          description: category.description || "",
          status: updatedStatus,
        }),
      });

      const data = await response.json();

      if (data.success) {
        fetchCategories();
      } else {
        alert(data.message || "Status update failed.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    }
  };

  // Search Categories
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="categories-page">

      <div className="admin-header">
        <div>
          <h1>Categories Management</h1>
          <p>Manage your store product categories</p>
        </div>

        <button
          className="add-category-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Category
        </button>
      </div>

      {/* Statistics */}

      <div className="admin-stats">

        <div className="stat-card">
          <h3>Total Categories</h3>
          <h2>{categories.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Active Categories</h3>
          <h2>
            {categories.filter((c) => c.status === "Active").length}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Inactive Categories</h3>
          <h2>
            {categories.filter((c) => c.status === "Inactive").length}
          </h2>
        </div>

      </div>

      {/* Add / Edit Form */}

      {showForm && (

        <div className="category-form-card">

          <h2>
            {editingId !== null ? "Edit Category" : "Add New Category"}
          </h2>

          <form onSubmit={saveCategory}>

            <label>Category Name</label>

            <input
              type="text"
              placeholder="Enter category name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              required
            />

            <label>Description</label>

            <textarea
              placeholder="Enter category description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
            />

            <div className="category-form-actions">

              <button type="submit" className="add-category-btn">
                {editingId !== null ? "Update Category" : "Save Category"}
              </button>

              <button
                type="button"
                className="cancel-category-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      )}

      {/* Categories Table */}

      <div className="categories-table-card">

        <div className="categories-table-header">

          <h2>All Categories</h2>

          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="table-container">

          <table className="products-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Category Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    Loading categories...
                  </td>
                </tr>

              ) : filteredCategories.length > 0 ? (

                filteredCategories.map((category) => (

                  <tr key={category.id}>

                    <td>{category.id}</td>

                    <td>{category.name}</td>

                    <td>{category.description}</td>

                    <td>
                      <button
                        className={
                          category.status === "Active"
                            ? "status-delivered"
                            : "status-cancelled"
                        }
                        onClick={() => toggleStatus(category)}
                      >
                        {category.status}
                      </button>
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => editCategory(category)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteCategory(category.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No categories found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}