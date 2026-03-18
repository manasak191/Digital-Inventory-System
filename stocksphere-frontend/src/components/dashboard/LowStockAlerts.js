import React, { useEffect, useState } from "react";
import API from "../../services/api";

function LowStockAlerts() {
  const [lowStockItems, setLowStockItems] = useState([]);

  useEffect(() => {
    fetchLowStockItems();
  }, []);

  const fetchLowStockItems = async () => {
    try {
      const res = await API.get("/api/reports/low-stock"); // Backend route
       console.log("Low Stock API response:", res.data);
      setLowStockItems(res.data);
    } catch (error) {
      console.error("Error fetching low stock items:", error);
    }
  };

  if (lowStockItems.length === 0) {
    return (
      <div style={{ marginTop: "20px" }}>
        <h3>Low Stock Alerts</h3>
        <p>No alerts</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Low Stock Alerts</h3>
      <ul>
        {lowStockItems.map((item) => (
          <li key={item.product_id}>
            Product ID {item.product_id} ({item.name}) – Only {item.quantity} left
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LowStockAlerts;