// backend/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const db = require("../config/db");
const reportService = require('../services/reportservice');

// ====== GET ALL PRODUCTS ======
router.get('/products', async (req, res) => {
  try {
    
    const products = await reportService.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch products report' });
  }
});

// ====== GET LOW STOCK PRODUCTS ======
router.get("/low-stock", (req, res) => {
  const sql = "SELECT * FROM products WHERE quantity <= reorder_level";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result); // must return an array!
  });
});

// ====== GET ALL TRANSACTIONS ======
router.get('/transactions', async (req, res) => {
  try {
    const filter = req.query; // optional filters: type, startDate, endDate
    const transactions = await reportService.getTransactions(filter);
    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch transactions report' });
  }
});

// ====== GET TRANSACTION SUMMARY ======
router.get('/transactions/summary', async (req, res) => {
  try {
    const summary = await reportService.getTransactionSummary();
    res.json(summary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch transaction summary' });
  }
});

module.exports = router;