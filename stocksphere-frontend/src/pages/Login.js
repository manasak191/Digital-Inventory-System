import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Validation
  const validate = () => {

    let newErrors = {};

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
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors({ general: data.message || "Login failed" });
    } else {
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      console.log("Login Success");
      navigate("/"); 
    }

  } catch (error) {
    console.error("Login error:", error);
    setErrors({ general: "Server error. Try again later." });
  }
};

  return (
    <div style={styles.container}>

      <h1 style={styles.header}>Digital Inventory System</h1>

      <div style={styles.content}>

        <div style={styles.left}></div>

        <form style={styles.formContainer} onSubmit={handleSubmit}>

          <h2 style={{ textAlign: "center", color: "white" }}>Login</h2>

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

          {errors.general && <p style={styles.error}>{errors.general}</p>}
          <button type="submit" style={styles.button}>
            Login
          </button>

          <p style={{ marginTop: "15px", color: "white" }}>
            Don't have an account?
            <Link to="/register" style={styles.link}> Register Now</Link>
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

  background:"rgba(255, 255, 255, 0.15)", 
  backdropFilter:"blur(12px)",
  WebkitBackdropFilter:"blur(12px)",

  border:"1px solid rgba(255,255,255,0.3)",
  boxShadow:"0 8px 32px rgba(0,0,0,0.3)"
},

input:{
  width:"100%",
  padding:"10px",
  marginTop:"10px",
  borderRadius:"5px",
  border:"1px solid rgba(255,255,255,0.5)",
  background:"rgba(255,255,255,0.3)",
  color:"#000"
},

button:{
  width:"100%",
  padding:"10px",
  marginTop:"20px",
  background:"#2563eb",
  color:"white",
  border:"none",
  borderRadius:"5px",
  cursor:"pointer",
  fontWeight:"bold"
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

export default Login;