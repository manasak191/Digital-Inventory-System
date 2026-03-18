const db = require('../config/db');

// Create a new supplier
const createSupplier = (supplierData, callback) => {
  const { name, contact_person, phone, email, address } = supplierData;
  const sql = `
    INSERT INTO suppliers
    (name, contact_person, phone, email, address)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [name, contact_person, phone, email, address], callback);
};

// Get all suppliers
const getSuppliers = (callback) => {
  const sql = `SELECT * FROM suppliers`;
  db.query(sql, callback);
};

// Get supplier by ID
const getSupplierById = (id, callback) => {
  const sql = `SELECT * FROM suppliers WHERE supplier_id = ?`;
  db.query(sql, [id], callback);
};

// Update supplier
const updateSupplier = (id, supplierData, callback) => {
  const { name, contact_person, phone, email, address } = supplierData;
  const sql = `
    UPDATE suppliers SET
    name = ?, contact_person = ?, phone = ?, email = ?, address = ?
    WHERE supplier_id = ?
  `;
  db.query(sql, [name, contact_person, phone, email, address, id], callback);
};

// Delete supplier
const deleteSupplier = (id, callback) => {
  const sql = `DELETE FROM suppliers WHERE supplier_id = ?`;
  db.query(sql, [id], callback);
};

module.exports = {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier
};