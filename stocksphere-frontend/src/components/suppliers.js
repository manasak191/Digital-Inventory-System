import React, { useState, useEffect } from "react";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    contact_person: "",
    phone: "",
    email: "",
    address: ""
  });
  const [editingId, setEditingId] = useState(null);

  const fetchSuppliers = async () => {
    const res = await fetch("http://localhost:5000/suppliers");
    const data = await res.json();
    setSuppliers(data);
  };

  useEffect(() => { fetchSuppliers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetch(`http://localhost:5000/suppliers/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      setEditingId(null);
    } else {
      await fetch("http://localhost:5000/api/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
    }
    setFormData({ name: "", contact_person: "", phone: "", email: "", address: "" });
    fetchSuppliers();
  };

  const handleEdit = (s) => { setEditingId(s.supplier_id); setFormData(s); };
  const handleDelete = async (id) => { await fetch(`http://localhost:5000/suppliers/${id}`, { method: "DELETE" }); fetchSuppliers(); };

  return (
    <div>
      <h2>Suppliers</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name:e.target.value})} />
        <input placeholder="Contact Person" value={formData.contact_person} onChange={e => setFormData({...formData, contact_person:e.target.value})} />
        <input placeholder="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone:e.target.value})} />
        <input placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email:e.target.value})} />
        <input placeholder="Address" value={formData.address} onChange={e => setFormData({...formData, address:e.target.value})} />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>

      <table border="1">
        <thead>
          <tr><th>Name</th><th>Contact</th><th>Phone</th><th>Email</th><th>Address</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.supplier_id}>
              <td>{s.name}</td><td>{s.contact_person}</td><td>{s.phone}</td><td>{s.email}</td><td>{s.address}</td>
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

export default Suppliers;