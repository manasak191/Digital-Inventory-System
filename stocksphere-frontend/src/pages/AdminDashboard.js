import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  
  const goTo = (path) => {
    navigate(path);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Admin Dashboard</h2>
      <p style={styles.subtitle}>Welcome, Admin! Choose a section to manage:</p>

      <div style={styles.cardContainer}>
        <div style={styles.card} onClick={() => goTo("/categories")}>
          <h3>Category Management</h3>
          <p>Manage product categories</p>
        </div>

        <div style={styles.card} onClick={() => goTo("/suppliers")}>
          <h3>Supplier Management</h3>
          <p>Manage suppliers and contacts</p>
        </div>

        <div
          style={styles.card}
          onClick={() => goTo("/users")}
          onMouseOver={e => Object.assign(e.currentTarget.style, { transform: "scale(1.05)", boxShadow: "0 6px 15px rgba(0,0,0,0.3)" })}
          onMouseOut={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" })}
        >
          <h3>User Management</h3>
          <p>Manage system users and roles</p>
        </div>
        <div style={styles.card} onClick={() => goTo("/reports")}>
          <h3>Reports Panel</h3>
          <p>View stock, transactions, and summaries</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    marginBottom: "30px",
    color: "#555",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
  },
};

export default AdminDashboard;