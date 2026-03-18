const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController");

// Stock-in and stock-out routes
router.post("/stock-in", transactionController.stockIn);
router.post("/stock-out", transactionController.stockOut);

// Get transaction history
router.get("/", transactionController.getTransactions);
router.put("/:id", transactionController.updateTransaction); 

module.exports = router;