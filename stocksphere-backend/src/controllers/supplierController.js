const db = require("../config/db");


exports.getSuppliers = (req, res) => {
  const sql = "SELECT * FROM suppliers";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};


exports.addSupplier = (req, res) => {
  const { name, contact_person, phone, email, address } = req.body;

  const sql =
    "INSERT INTO suppliers (name, contact_person, phone, email, address) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, contact_person, phone, email, address], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Supplier added successfully", supplierId: result.insertId });
  });
};


exports.updateSupplier = (req, res) => {
  const id = req.params.id;
  const { name, contact_person, phone, email, address } = req.body;

  const sql =
    "UPDATE suppliers SET name=?, contact_person=?, phone=?, email=?, address=? WHERE supplier_id=?";

  db.query(sql, [name, contact_person, phone, email, address, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Supplier updated successfully" });
  });
};


exports.deleteSupplier = (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM suppliers WHERE supplier_id=?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Supplier deleted successfully" });
  });
};