const db = require("../config/db");


exports.getProducts = (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, result) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};


exports.addProduct = (req, res) => {
  const { name, sku, category_id, supplier_id, price, quantity, reorder_level } = req.body;

  const sql = `
    INSERT INTO products
      (name, sku, category_id, supplier_id, price, quantity, reorder_level)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, sku, category_id, supplier_id, price, quantity, reorder_level],
    (err, result) => {
      if (err) {
        console.log("DB Error:", err);
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Product added successfully", product_id: result.insertId });
    }
  );
};


exports.updateProduct = (req, res) => {
  const id = req.params.id;
  const { name, sku, category_id, supplier_id, price, quantity, reorder_level } = req.body;

  const sql = `
    UPDATE products
    SET name=?, sku=?, category_id=?, supplier_id=?, price=?, quantity=?, reorder_level=?
    WHERE product_id=?
  `;

  db.query(
    sql,
    [name, sku, category_id, supplier_id, price, quantity, reorder_level, id],
    (err, result) => {
      if (err) {
        console.log("DB Error:", err);
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Product updated successfully" });
    }
  );
};


exports.deleteProduct = (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM products WHERE product_id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Product deleted successfully" });
  });
};