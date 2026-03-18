// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// 1️⃣ Get all users
router.get("/", (req, res) => {
  const sql = "SELECT user_id, name, role, email FROM users"; // include email
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// 2️⃣ Add a new user
const bcrypt = require("bcrypt"); // add at the top with other requires

// 2️⃣ Add a new user
router.post("/", async (req, res) => {
  const { name, email, role } = req.body;

  if (!name || !email || !role) {
    return res.status(400).json({ error: "Name, Email, and Role are required" });
  }

  try {
    const status = "Active"; // default status
    const defaultPassword = "123456"; // default password
    const hashedPassword = await bcrypt.hash(defaultPassword, 10); // hash password

    const sql =
      "INSERT INTO users (name, email, role, status, password) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [name, email, role, status, hashedPassword], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "User added successfully", user_id: result.insertId });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3️⃣ Edit/update a user
router.put("/:id", (req, res) => {
  const userId = req.params.id;
  const { name, role, email } = req.body;

  if (!name || !role || !email) {
    return res.status(400).json({ error: "Name, role, and email are required" });
  }

  const sql = "UPDATE users SET name = ?, role = ?, email = ? WHERE user_id = ?";
  db.query(sql, [name, role, email, userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User updated successfully" });
  });
});

// 4️⃣ Delete a user
router.delete("/:id", (req, res) => {
  const userId = req.params.id;

  const sql = "DELETE FROM users WHERE user_id = ?";
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted successfully" });
  });
});

module.exports = router;