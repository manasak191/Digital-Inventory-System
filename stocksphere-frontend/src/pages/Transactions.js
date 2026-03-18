import React, { useEffect, useState } from "react";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    product_id: "",
    transaction_type: "IN",
    quantity: "",
    performed_by: ""
  });
  const [editingId, setEditingId] = useState(null);

  
  const fetchTransactions = () => {
    fetch("http://localhost:5000/api/transactions")
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((err) => console.error("Error fetching transactions:", err));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    let url = "";
    let method = "";

    if (editingId) {
      
      url = `http://localhost:5000/api/transactions/${editingId}`;
      method = "PUT";
    } else {
      
      url =
        formData.transaction_type === "IN"
          ? "http://localhost:5000/api/transactions/stock-in"
          : "http://localhost:5000/api/transactions/stock-out";
      method = "POST";
    }

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then(async (res) => {
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(msg);
        }
        return res.text();
      })
      .then((msg) => {
        alert(msg);
        setFormData({
          product_id: "",
          transaction_type: "IN",
          quantity: "",
          performed_by: ""
        });
        setEditingId(null);
        fetchTransactions();
      })
      .catch((err) => {
        alert("Error submitting transaction: " + err.message);
        console.error(err);
      });
  };

  
  const handleEdit = (t) => {
    setFormData({
      product_id: t.product_id,
      transaction_type: t.transaction_type,
      quantity: t.quantity,
      performed_by: t.performed_by
    });
    setEditingId(t.transaction_id);
  };

  
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      fetch(`http://localhost:5000/api/transactions/${id}`, {
        method: "DELETE"
      })
        .then(() => fetchTransactions())
        .catch((err) => console.error(err));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Transactions</h2>

      
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="number"
          name="product_id"
          placeholder="Product ID"
          value={formData.product_id}
          onChange={handleChange}
          required
        />
        <select
          name="transaction_type"
          value={formData.transaction_type}
          onChange={handleChange}
        >
          <option value="IN">Stock-In</option>
          <option value="OUT">Stock-Out</option>
        </select>
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="performed_by"
          placeholder="Performed By"
          value={formData.performed_by}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? "Update" : "Add"} Transaction</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setFormData({
                product_id: "",
                transaction_type: "IN",
                quantity: "",
                performed_by: ""
              });
              setEditingId(null);
            }}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product ID</th>
            <th>Transaction Type</th>
            <th>Quantity</th>
            <th>Date</th>
            <th>Performed By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr key={t.transaction_id}>
                <td>{t.transaction_id}</td>
                <td>{t.product_id}</td>
                <td>{t.transaction_type}</td>
                <td>{t.quantity}</td>
                <td>{new Date(t.transaction_date).toLocaleString()}</td>
                <td>{t.performed_by}</td>
                <td>
                  <button onClick={() => handleEdit(t)}>Edit</button>
                  <button onClick={() => handleDelete(t.transaction_id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;