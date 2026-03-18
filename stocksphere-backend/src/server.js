// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Database connection
const db = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes"); // placeholder if not implemented yet
const supplierRoutes = require("./routes/supplierRoutes");
const transactionRoutes = require("./routes/transactionRoutes"); // placeholder if not implemented yet
const reportRoutes = require('./routes/reportRoutes');
const reportService = require('./services/reportservice');
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

// Import JWT middleware
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("StockSphere Backend Running ✅");
});

// Public routes (no token required)
app.use("/api/auth", authRoutes);

// Protected routes (JWT required)
app.use("/api/products",  productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/transactions",  transactionRoutes);
app.use('/api/reports',  require("./routes/reportRoutes"));
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);

// Test MySQL connection


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});