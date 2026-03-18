import React, { useState, useEffect } from "react";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState("stock-in"); // default view

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/transactions/${type}`);
      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [type]);

  return (
    <div>
      <h2>Transactions</h2>

      <div>
        <label>Transaction Type: </label>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="stock-in">Stock In</option>
          <option value="stock-out">Stock Out</option>
          <option value="all">All</option>
        </select>
      </div>

      <table border="1">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Product ID</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Transaction Date</th>
            <th>Performed By</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map(t => (
              <tr key={t.transaction_id}>
                <td>{t.transaction_id}</td>
                <td>{t.product_id}</td>
                <td>{t.transaction_type}</td>
                <td>{t.quantity}</td>
                <td>{new Date(t.transaction_date).toLocaleString()}</td>
                <td>{t.performed_by}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No transactions found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;