import React, { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category_id: "",
    supplier_id: "",
    price: "",
    quantity: "",
    reorder_level: ""
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all products
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
        else setProducts([]);
      })
      .catch((err) => console.error("Fetch products error:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add or Update product
  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert numbers properly
    const payload = {
      ...formData,
      category_id: Number(formData.category_id),
      supplier_id: Number(formData.supplier_id),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      reorder_level: Number(formData.reorder_level)
    };

    const url = editingId
      ? `http://localhost:5000/api/products/${editingId}`
      : "http://localhost:5000/api/products";

    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Operation successful");
        fetchProducts();
        setFormData({
          name: "",
          sku: "",
          category_id: "",
          supplier_id: "",
          price: "",
          quantity: "",
          reorder_level: ""
        });
        setEditingId(null);
      })
      .catch((err) => {
        console.error("Submit product error:", err);
        alert("Error submitting product");
      });
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      sku: product.sku,
      category_id: product.category_id,
      supplier_id: product.supplier_id,
      price: product.price,
      quantity: product.quantity,
      reorder_level: product.reorder_level
    });
    setEditingId(product.product_id);
  };

  // Delete product
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message || "Product deleted successfully");
          fetchProducts();
        })
        .catch((err) => {
          console.error("Delete product error:", err);
          alert("Error deleting product");
        });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="sku"
          placeholder="SKU"
          value={formData.sku}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="category_id"
          placeholder="Category ID"
          value={formData.category_id}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="supplier_id"
          placeholder="Supplier ID"
          value={formData.supplier_id}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="reorder_level"
          placeholder="Reorder Level"
          value={formData.reorder_level}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? "Update" : "Add"} Product</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({
                name: "",
                sku: "",
                category_id: "",
                supplier_id: "",
                price: "",
                quantity: "",
                reorder_level: ""
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Table */}
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>SKU</th>
              <th>Category ID</th>
              <th>Supplier ID</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Reorder Level</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.product_id}>
                <td>{p.product_id}</td>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>{p.category_id}</td>
                <td>{p.supplier_id}</td>
                <td>{p.price}</td>
                <td>{p.quantity}</td>
                <td>{p.reorder_level}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Edit</button>
                  <button onClick={() => handleDelete(p.product_id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Products;