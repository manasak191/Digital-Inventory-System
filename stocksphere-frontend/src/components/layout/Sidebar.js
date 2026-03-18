import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <div style={styles.sidebar}>

      <h3 style={styles.title}>Menu</h3>

      <ul style={styles.menu}>

        {/* Dashboard */}
        <li style={styles.item} onClick={() => navigate("/")}>
          Dashboard
        </li>

        {/* Inventory Staff Menu */}
        {user?.role === "Inventory Staff" && (
          <>
            <li style={styles.item} onClick={() => navigate("/products")}>
              Products
            </li>

            <li style={styles.item} onClick={() => navigate("/suppliers")}>
              Suppliers
            </li>

            <li style={styles.item} onClick={() => navigate("/transactions")}>
              Transactions
            </li>
          </>
        )}

        {/* Admin Menu */}
        {user?.role === "Admin" && (
          <>
            <li style={styles.item} onClick={() => navigate("/suppliers")}>
              Suppliers
            </li>

            <li style={styles.item} onClick={() => navigate("/reports")}>
              Reports
            </li>

            <li style={styles.item} onClick={() => navigate("/users")}>
              User Management
            </li>

            <li style={styles.item} onClick={() => navigate("/categories")}>
              Categories
            </li>
          </>
        )}

      </ul>

    </div>

  );
}

const styles = {

  sidebar:{
    width:"220px",
    height:"100vh",
    background:"#111827",
    color:"white",
    padding:"20px"
  },

  title:{
    marginBottom:"20px"
  },

  menu:{
    listStyle:"none",
    padding:0
  },

  item:{
    padding:"10px",
    marginBottom:"10px",
    background:"#1f2937",
    borderRadius:"5px",
    cursor:"pointer"
  }

};

export default Sidebar;