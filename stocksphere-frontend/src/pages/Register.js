import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",   // ✅ added
    role: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {

    let newErrors = {};

    if (!formData.name) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } 
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } 
    else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    // ✅ Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } 
    else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    // Prepare data to send (without confirmPassword)
    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role
    };

    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors({ general: data.message || "Registration failed" });
    } else {
      
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      console.log("Registration Success");
      navigate("/"); 
    }

  } catch (error) {
    console.error("Registration error:", error);
    setErrors({ general: "Server error. Try again later." });
  }
};

  return (
    <div style={styles.container}>

      <h1 style={styles.header}>Digital Inventory System</h1>

      <div style={styles.content}>

        <div style={styles.left}></div>

        <form style={styles.formContainer} onSubmit={handleSubmit}>

          <h2 style={{textAlign:"center", color:"white"}}>Register</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            style={styles.input}
            onChange={handleChange}
          />
          {errors.name && <p style={styles.error}>{errors.name}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            style={styles.input}
            onChange={handleChange}
          />
          {errors.email && <p style={styles.error}>{errors.email}</p>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            style={styles.input}
            onChange={handleChange}
          />
          {errors.password && <p style={styles.error}>{errors.password}</p>}

          
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            style={styles.input}
            onChange={handleChange}
          />
          {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Role</option>
            <option value="Inventory Staff">Inventory Staff</option>
            <option value="Admin">Admin</option>
          </select>
          {errors.role && <p style={styles.error}>{errors.role}</p>}

          {errors.general && <p style={styles.error}>{errors.general}</p>}
          <button type="submit" style={styles.button}>
            Register
          </button>

          <p style={{marginTop:"15px", color:"white"}}>
            Already have an account?
            <Link to="/login" style={styles.link}> Login</Link>
          </p>

        </form>

      </div>
    </div>
  );
}

const styles = {
  container:{
    height:"100vh",
    backgroundImage:"url('/login.jpeg')",
    backgroundSize:"cover",
    backgroundPosition:"center"
  },

  header:{
    textAlign:"center",
    padding:"20px",
    color:"white",
    fontSize:"32px",
    fontWeight:"bold",
    background:"rgba(0,0,0,0.6)"
  },

  content:{
    display:"flex",
    height:"85vh",
    alignItems:"center",
    justifyContent:"flex-end",
    paddingRight:"80px"
  },

  left:{
    flex:1
  },

  formContainer:{
    width:"350px",
    padding:"40px",
    borderRadius:"15px",
    background:"rgba(255,255,255,0.15)",
    backdropFilter:"blur(12px)",
    border:"1px solid rgba(255,255,255,0.3)",
    boxShadow:"0 8px 32px rgba(0,0,0,0.3)"
  },

  input:{
    width:"100%",
    padding:"10px",
    marginTop:"10px",
    borderRadius:"5px",
    border:"1px solid rgba(255,255,255,0.5)",
    background:"rgba(255,255,255,0.3)"
  },

  button:{
    width:"100%",
    padding:"10px",
    marginTop:"20px",
    background:"#2563eb",
    color:"white",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer"
  },

  link:{
    color:"#60a5fa",
    fontWeight:"bold",
    textDecoration:"none",
    marginLeft:"5px"
  },

  error:{
    color:"#ff4d4d",
    fontSize:"12px",
    marginTop:"5px"
  }
};

export default Register;