const db = require("../config/db");

// 1️⃣ Get all products
const getAllProducts = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        p.product_id,
        p.name,
        p.sku,
        p.category_id,
        p.price,
        p.quantity,
        p.reorder_level,
        s.name AS supplier_name
      FROM products p
      LEFT JOIN suppliers s ON p.supplier_id = s.supplier_id
    `;

    db.query(sql, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};

// 2️⃣ Get transactions
const getTransactions = () => {
  return new Promise((resolve, reject) => {
    db.query(`
      SELECT 
        t.transaction_id,
        t.transaction_type,
        t.quantity,
        t.transaction_date,
        p.name AS Product_name,
        u.name AS User_name
      FROM transactions t
      LEFT JOIN products p 
        ON t.product_id = p.product_id
      LEFT JOIN users u 
        ON t.performed_by = u.user_id
    `, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};


// 3️⃣ Transaction summary
const getTransactionSummary = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        SUM(CASE WHEN transaction_type = 'IN' THEN quantity ELSE 0 END) AS totalStockIn,
        SUM(CASE WHEN transaction_type = 'OUT' THEN quantity ELSE 0 END) AS totalStockOut
      FROM transactions
    `;

    db.query(sql, (err, result) => {
      if (err) {
        reject(err);
      } else {
        const totalStockIn = result[0].totalStockIn || 0;
        const totalStockOut = result[0].totalStockOut || 0;

        resolve({
          totalStockIn,
          totalStockOut,
          currentStock: totalStockIn - totalStockOut
        });
      }
    });
  });
};

module.exports = {
  getAllProducts,
  getTransactions,
  getTransactionSummary
};