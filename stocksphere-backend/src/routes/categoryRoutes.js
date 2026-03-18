// routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// 1️⃣ Get all categories
router.get("/", (req, res) => {
  const sql = "SELECT category_id, category_name, description FROM categories";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 2️⃣ Get single category by ID
router.get("/:id", (req, res) => {
  const categoryId = req.params.id;
  const sql = "SELECT category_id, category_name, description FROM categories WHERE category_id = ?";
  db.query(sql, [categoryId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Category not found" });
    res.json(results[0]);
  });
});

// 3️⃣ Add new category
router.post("/", (req, res) => {
  const { category_name, description } = req.body;

  if (!category_name) return res.status(400).json({ error: "Category name is required" });

  const sql = "INSERT INTO categories (category_name, description) VALUES (?, ?)";
  db.query(sql, [category_name, description || ""], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Category added successfully", category_id: result.insertId });
  });
});

// 4️⃣ Update category
router.put("/:id", (req, res) => {
  const categoryId = req.params.id;
  const { category_name, description } = req.body;

  if (!category_name) return res.status(400).json({ error: "Category name is required" });

  const sql = "UPDATE categories SET category_name = ?, description = ? WHERE category_id = ?";
  db.query(sql, [category_name, description || "", categoryId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Category updated successfully" });
  });
});

// 5️⃣ Delete category
router.delete("/:id", (req, res) => {
  const categoryId = req.params.id;

  const sql = "DELETE FROM categories WHERE category_id = ?";
  db.query(sql, [categoryId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Category deleted successfully" });
  });
});

module.exports = router;