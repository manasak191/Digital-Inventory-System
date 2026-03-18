const db = require('../config/db');

// Create a new product
const createProduct = (productData, callback) => {
  const { name, sku, category_id, supplier_id, price, quantity, reorder_level } = productData;
  const sql = `
    INSERT INTO products
    (name, sku, category_id, supplier_id, price, quantity, reorder_level, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
  `;
  db.query(sql, [name, sku, category_id, supplier_id, price, quantity, reorder_level], callback);
};

// Get all products
const getProducts = (callback) => {
  const sql = `SELECT * FROM products`;
  db.query(sql, callback);
};

// Get product by ID
const getProductById = (id, callback) => {
  const sql = `SELECT * FROM products WHERE product_id = ?`;
  db.query(sql, [id], callback);
};

// Update product
const updateProduct = (id, productData, callback) => {
  const { name, sku, category_id, supplier_id, price, quantity, reorder_level } = productData;
  const sql = `
    UPDATE products SET
    name = ?, sku = ?, category_id = ?, supplier_id = ?, price = ?, quantity = ?, reorder_level = ?
    WHERE product_id = ?
  `;
  db.query(sql, [name, sku, category_id, supplier_id, price, quantity, reorder_level, id], callback);
};

// Delete product
const deleteProduct = (id, callback) => {
  const sql = `DELETE FROM products WHERE product_id = ?`;
  db.query(sql, [id], callback);
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};