import React, { useEffect, useState } from "react";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [description, setDescription] = useState(""); // ← add this

  // Fetch categories from backend
  const fetchCategories = () => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleSubmit = (e) => {
  e.preventDefault();

  if (!name) return alert("Category name is required");

  const method = editingId ? "PUT" : "POST";
  const url = editingId
    ? `http://localhost:5000/api/categories/${editingId}`
    : "http://localhost:5000/api/categories";

  fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      category_name: name,
      description: description || "" 
    }),
  })
    .then((res) => res.json())
    .then(() => {
      setName("");
      setDescription(""); 
      setEditingId(null);
      fetchCategories(); 
    })
    .catch((err) => console.error(err));
};

  
  const handleEdit = (category) => {
    setName(category.name);
    setEditingId(category.category_id);
  };


  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      fetch(`http://localhost:5000/api/categories/${id}`, { method: "DELETE" })
        .then((res) => res.json())
        .then(() => fetchCategories())
        .catch((err) => console.error(err));
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Category Management</h2>

      
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
  
  <input
    type="text"
    placeholder="Category Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    required
    style={{ padding: "5px", marginRight: "10px" }}
  />

  
  <input
    type="text"
    placeholder="Category Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    style={{ padding: "5px", marginRight: "10px" }}
  />

  <button type="submit" style={{ padding: "5px 10px" }}>
    {editingId ? "Update" : "Add"}
  </button>

  {editingId && (
    <button
      type="button"
      onClick={() => { setEditingId(null); setName(""); setDescription(""); }}
      style={{ padding: "5px 10px", marginLeft: "10px" }}
    >
      Cancel
    </button>
  )}
</form>

      
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead style={{ background: "#f0f0f0" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
  {categories.length > 0 ? (
    categories.map((cat) => (
      <tr key={cat.category_id}>
        <td>{cat.category_id}</td>
        <td>{cat.category_name}</td>   
        <td>{cat.description}</td>     
        <td>
          <button onClick={() => handleEdit(cat)} style={{ marginRight: "8px" }}>
            Edit
          </button>
          <button onClick={() => handleDelete(cat.category_id)}>Delete</button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4" style={{ textAlign: "center" }}>
        No categories found
      </td>
    </tr>
  )}
</tbody>
      </table>
    </div>
  );
}

export default CategoryManagement;