import React from "react";
import { useNavigate } from "react-router-dom";


function Navbar() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.navbar}>

      {/* Logo */}
      <div style={styles.logo}>
        <h2>Digital Inventory System</h2>
      </div>

      {/* Profile Section */}
      <div style={styles.profileSection}>

        {/* Avatar */}
        <img src="/avatar.jpg" alt="profile" style={styles.avatar} />

        {/* User Info */}
        <div style={styles.userInfo}>
          <p style={styles.name}>{user?.name}</p>
          <p style={styles.email}>{user?.email}</p>
          <p style={styles.role}>{user?.role}</p>
        </div>

        {/* Logout */}
        <button onClick={logout} style={styles.logout}>
          Logout
        </button>

      </div>

    </div>
  );
}

const styles = {

  navbar:{
    height:"60px",
    background:"#1f2937",
    color:"white",
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    padding:"0 20px"
  },

  logo:{
    fontWeight:"bold"
  },

  profileSection:{
    display:"flex",
    alignItems:"center",
    gap:"15px"
  },

  avatar:{
    width:"40px",
    height:"40px",
    borderRadius:"50%",
    objectFit:"cover"
  },

  userInfo:{
    display:"flex",
    flexDirection:"column",
    fontSize:"12px"
  },

  name:{ margin:0, fontWeight:"bold" },
  email:{ margin:0 },
  role:{ margin:0, color:"#9ca3af" },

  logout:{
    background:"#ef4444",
    color:"white",
    border:"none",
    padding:"6px 12px",
    borderRadius:"5px",
    cursor:"pointer"
  }

};

export default Navbar;