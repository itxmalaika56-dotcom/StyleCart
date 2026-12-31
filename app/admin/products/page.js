"use client";

import { useState, useEffect } from "react";

export default function ProductsPage() {

  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
  });

  // Fetch Products from Database
  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        alert("Products load nahi ho sake.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Reset Form
  function resetForm() {
    setNewProduct({
      name: "",
      category: "",
      price: "",
      stock: "",
      image: "",
    });

    setEditingId(null);
    setShowForm(false);
  }

  // Add or Update Product
  async function addProduct(e) {
    e.preventDefault();

    const product = {
      ...newProduct,
      name: newProduct.name.trim(),
      category: newProduct.category.trim(),
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
    };

    if (
      !product.name ||
      !product.category ||
      !Number.isFinite(product.price) ||
      product.price <= 0 ||
      !Number.isInteger(product.stock) ||
      product.stock < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    try {
      const response = await fetch("/api/products", {
        method: editingId !== null ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingId !== null
            ? { ...product, id: editingId }
            : product
        ),
      });

      const data = await response.json();

      if (data.success) {
        alert(
          editingId !== null
            ? "Product updated successfully!"
            : "Product added successfully!"
        );

        resetForm();
        fetchProducts();

      } else {
        alert(data.message || "Something went wrong.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    }
  }

  // Edit Product
  function editProduct(product) {

    setNewProduct({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image || "",
    });

    setEditingId(product.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Delete Product
  async function deleteProduct(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Product deleted successfully!");

        if (editingId === id) {
          resetForm();
        }

        fetchProducts();

      } else {
        alert(data.message || "Delete failed.");
      }

    } catch (error) {
      console.error(error);
      alert("Database connection error!");
    }
  }

  // Image Upload
  function handleImageUpload(e) {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {

      setNewProduct((prev) => ({
        ...prev,
        image: reader.result,
      }));

    };

    reader.readAsDataURL(file);
  }

  return (

    <div className="products-page">

      {/* Header */}

      <div className="products-header">

        <div>
          <h1>Products Management</h1>
          <p>Manage your StyleCart products here.</p>
        </div>

        <button
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setEditingId(null);
              setNewProduct({
                name: "",
                category: "",
                price: "",
                stock: "",
                image: "",
              });
              setShowForm(true);
            }
          }}
        >
          + Add New Product
        </button>

      </div>

      {/* Add / Edit Product Form */}

      {showForm && (

        <form
          className="product-form"
          onSubmit={addProduct}
        >

          <h2>
            {editingId !== null
              ? "Edit Product"
              : "Add New Product"}
          </h2>

          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                category: e.target.value,
              })
            }
            required
          />

          <input
            type="number"
            placeholder="Price"
            min="1"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                price: e.target.value,
              })
            }
            required
          />

          <input
            type="number"
            placeholder="Stock Quantity"
            min="0"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                stock: e.target.value,
              })
            }
            required
          />

          {/* Image Upload */}

          <div className="image-upload-section">

            <label>Product Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />

            {newProduct.image && (

              <img
                src={newProduct.image}
                alt="Product Preview"
                className="product-image-preview"
              />

            )}

          </div>

          {/* Form Buttons */}

          <button type="submit">

            {editingId !== null
              ? "Update Product"
              : "Save Product"}

          </button>

          <button
            type="button"
            className="cancel-product"
            onClick={resetForm}
          >
            Cancel
          </button>

        </form>

      )}

      {/* Products Table */}

      <div className="products-table-container">

        <h2>
          All Products ({products.length})
        </h2>

        <table className="products-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  Loading products...
                </td>
              </tr>

            ) : products.length > 0 ? (

              products.map((product) => (

                <tr key={product.id}>

                  <td>{product.id}</td>

                  <td>

                    {product.image ? (

                      <img
                        src={product.image}
                        alt={product.name}
                        className="table-product-image"
                      />

                    ) : (

                      <span className="no-image">
                        No Image
                      </span>

                    )}

                  </td>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>Rs. {product.price}</td>

                  <td>{product.stock}</td>

                  <td>

                    <button
                      className="edit-product"
                      onClick={() => editProduct(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-product"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No products available.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}