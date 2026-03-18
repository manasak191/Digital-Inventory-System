import React, { useEffect, useState } from "react";

function RecentTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/transactions") 
      .then((res) => res.json())
      .then((data) => {
        
        const sorted = data.sort(
          (a, b) => new Date(b.transaction_date) - new Date(a.transaction_date)
        );
        setTransactions(sorted.slice(0, 5)); 
      })
      .catch((err) => console.error("Error fetching transactions:", err));
  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product ID</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Date</th>
              <th>Performed By</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.transaction_id}>
                <td>{t.transaction_id}</td>
                <td>{t.product_id}</td>
                <td>{t.transaction_type}</td>
                <td>{t.quantity}</td>
                <td>{new Date(t.transaction_date).toLocaleString()}</td>
                <td>{t.performed_by}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RecentTransactions;