import React, { useEffect, useState } from "react";

function Supplier() {
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    contact_person: "",
    phone: "",
    email: "",
    address: ""
  });
  const [editingId, setEditingId] = useState(null);

  
  const fetchSuppliers = () => {
    fetch("http://localhost:5000/api/suppliers")
      .then(res => res.json())
      .then(data => setSuppliers(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:5000/api/suppliers/${editingId}`
      : "http://localhost:5000/api/suppliers";
    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(() => {
        fetchSuppliers();
        setFormData({ name: "", contact_person: "", phone: "", email: "", address: "" });
        setEditingId(null);
      })
      .catch(err => console.error("Error submitting supplier", err));
  };

  const handleEdit = (supplier) => {
    setFormData({
      name: supplier.name,
      contact_person: supplier.contact_person,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address
    });
    setEditingId(supplier.supplier_id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this supplier?")) {
      fetch(`http://localhost:5000/api/suppliers/${id}`, { method: "DELETE" })
        .then(() => fetchSuppliers())
        .catch(err => console.error(err));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Suppliers</h2>

      
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input type="text" name="name" placeholder="Supplier Name" value={formData.name} onChange={handleChange} />
        <input type="text" name="contact_person" placeholder="Contact Person" value={formData.contact_person} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <button type="submit">{editingId ? "Update" : "Add"} Supplier</button>
      </form>

      
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Contact Person</th><th>Phone</th><th>Email</th><th>Address</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.supplier_id}>
              <td>{s.supplier_id}</td>
              <td>{s.name}</td>
              <td>{s.contact_person}</td>
              <td>{s.phone}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.supplier_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Supplier;