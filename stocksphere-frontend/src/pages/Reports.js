import React, { useEffect, useState } from "react";

function ReportsPanel() {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({});

  
  useEffect(() => {
    
    fetch("http://localhost:5000/api/reports/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));

    
    fetch("http://localhost:5000/api/reports/low-stock")
      .then(res => res.json())
      .then(data => setLowStock(data))
      .catch(err => console.error(err));

    
    fetch("http://localhost:5000/api/reports/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error(err));

    
    fetch("http://localhost:5000/api/reports/transactions/summary")
      .then(res => res.json())
      .then(data => setSummary(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reports Panel</h2>

      <section>
        <h3>All Products</h3>
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Supplier</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.product_id}>
                <td>{p.product_id}</td>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>{p.category_id}</td>
                <td>{p.supplier_name || "No Supplier"}</td>
                <td>{p.price}</td>
                <td>{p.quantity}</td>
                <td>{p.reorder_level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3>Low Stock Products</h3>
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Quantity</th>
              <th>Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {lowStock.map(p => (
              <tr key={p.product_id}>
                <td>{p.product_id}</td>
                <td>{p.name}</td>
                <td>{p.quantity}</td>
                <td>{p.reorder_level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3>Transactions</h3>
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Date</th>
              <th>Performed By</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.transaction_id}>
                <td>{t.transaction_id}</td>
                <td>{t.Product_name || "No Product"}</td>
                <td>{t.transaction_type}</td>
                <td>{t.quantity}</td>
                <td>{new Date(t.transaction_date).toLocaleDateString()}</td>
                <td>{t.User_name || "No User"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3>Transaction Summary</h3>
        <ul>
          <li>Total Stock-In: {summary.totalStockIn || 0}</li>
          <li>Total Stock-Out: {summary.totalStockOut || 0}</li>
          <li>Current Stock: {summary.currentStock || 0}</li>
        </ul>
      </section>
    </div>
  );
}

export default ReportsPanel;