import React, { useEffect, useState } from "react";
import API from "../../services/api";

function StockSummary() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const totalProducts = products.length;

  const totalStockValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const lowStock = products.filter(p => p.quantity <= p.reorder_level).length;

  return (

    <div style={{display:"flex",gap:"20px"}}>

      <div style={{background:"#dbeafe",padding:"20px",width:"200px"}}>
        <h3>Total Products</h3>
        <p>{totalProducts}</p>
      </div>

      <div style={{background:"#dcfce7",padding:"20px",width:"200px"}}>
        <h3>Total Stock Value</h3>
        <p>₹{totalStockValue}</p>
      </div>

      <div style={{background:"#fee2e2",padding:"20px",width:"200px"}}>
        <h3>Low Stock Items</h3>
        <p>{lowStock}</p>
      </div>

    </div>

  );
}

export default StockSummary;