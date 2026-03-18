const express = require("express");
const router = express.Router();
const db = require("../config/db"); // your existing db connection
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your_jwt_secret_key"; // use env variable in production

// ====== REGISTER ======
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Check if email already exists
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).send(err);
      if (result.length > 0) return res.status(400).json({ message: "Email already registered" });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new user
      const sql = "INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, 'active')";
      db.query(sql, [name, email, hashedPassword, role || "Inventory Staff"], (err2, result2) => {
        if (err2) return res.status(500).send(err2);

        // Return user info and token
        const token = jwt.sign(
          { user_id: result2.insertId, role: role || "Inventory Staff" },
          JWT_SECRET,
          { expiresIn: "2h" }
        );

        res.status(201).json({
          user: {
            user_id: result2.insertId,
            name,
            email,
            role: role || "Inventory Staff",
            status: "active",
          },
          token
        });
      });
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ====== LOGIN ======
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(401).json({ message: "Invalid email or password" });

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign({ user_id: user.user_id, role: user.role }, JWT_SECRET, { expiresIn: "2h" });

    res.json({
      user: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
      token
    });
  });
});

module.exports = router;