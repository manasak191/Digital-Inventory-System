import React, { useState, useEffect } from "react";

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

  
  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      
      await fetch(`http://localhost:5000/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      setEditingId(null);
    } else {
      // Add
      await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
    }
    setFormData({
      name: "",
      sku: "",
      category_id: "",
      supplier_id: "",
      price: "",
      quantity: "",
      reorder_level: ""
    });
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingId(product.product_id);
    setFormData(product);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div>
      <h2>Products</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <input placeholder="SKU" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
        <input placeholder="Category ID" value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})} />
        <input placeholder="Supplier ID" value={formData.supplier_id} onChange={e => setFormData({...formData, supplier_id: e.target.value})} />
        <input placeholder="Price" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        <input placeholder="Quantity" type="number" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
        <input placeholder="Reorder Level" type="number" value={formData.reorder_level} onChange={e => setFormData({...formData, reorder_level: e.target.value})} />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th><th>SKU</th><th>Category</th><th>Supplier</th><th>Price</th><th>Qty</th><th>Reorder</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.product_id}>
              <td>{p.name}</td><td>{p.sku}</td><td>{p.category_id}</td><td>{p.supplier_id}</td>
              <td>{p.price}</td><td>{p.quantity}</td><td>{p.reorder_level}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.product_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;