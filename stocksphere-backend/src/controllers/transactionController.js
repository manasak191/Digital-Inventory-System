
const db = require("../config/db");


exports.stockIn = (req, res) => {
  console.log("Request Body:", req.body); 

  const { product_id, quantity, performed_by } = req.body;

  
  if (!product_id || !quantity || !performed_by) {
    return res.status(400).send("Missing value in the form!");
  }

  const sql =
    "INSERT INTO transactions (product_id, transaction_type, quantity, transaction_date, performed_by) VALUES (?, 'IN', ?, NOW(), ?)";

  db.query(sql, [product_id, quantity, performed_by], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Stock-In transaction added successfully ✅");
  });
};


exports.stockOut = (req, res) => {
  console.log("Request Body:", req.body);

  const { product_id, quantity, performed_by } = req.body;

  if (!product_id || !quantity || !performed_by) {
    return res.status(400).send("Missing value in the form!");
  }

 
  const checkSql = "SELECT quantity FROM products WHERE product_id = ?";
  db.query(checkSql, [product_id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (!result.length)
      return res.status(404).send("Product not found!");

    const currentQty = result[0].quantity;
    if (quantity > currentQty)
      return res
        .status(400)
        .send("Insufficient stock to perform this transaction.");

    // Reduce stock in products table
    const updateSql = "UPDATE products SET quantity = quantity - ? WHERE product_id = ?";
    db.query(updateSql, [quantity, product_id], (err2) => {
      if (err2) return res.status(500).send(err2);

      // Insert transaction record
      const insertSql =
        "INSERT INTO transactions (product_id, transaction_type, quantity, transaction_date, performed_by) VALUES (?, 'OUT', ?, NOW(), ?)";
      db.query(insertSql, [product_id, quantity, performed_by], (err3) => {
        if (err3) return res.status(500).send(err3);
        res.send("Stock-Out transaction recorded successfully ✅");
      });
    });
  });
};

// Get all transactions
exports.getTransactions = (req, res) => {
  const sql = "SELECT * FROM transactions ORDER BY transaction_date DESC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};  

// Update a transaction
exports.updateTransaction = (req, res) => {
  const id = req.params.id;
  const { product_id, transaction_type, quantity, performed_by } = req.body;

  if (!product_id || !transaction_type || !quantity || !performed_by) {
    return res.status(400).send("Missing value in the form!");
  }

  // For simplicity, only update performed_by and quantity, keep transaction_type and date as-is
  const sql = `
    UPDATE transactions 
    SET product_id = ?, transaction_type = ?, quantity = ?, performed_by = ? 
    WHERE transaction_id = ?`;
  
  db.query(sql, [product_id, transaction_type, quantity, performed_by, id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Transaction updated successfully ✅");
  });
};