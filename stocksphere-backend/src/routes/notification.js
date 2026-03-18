const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Sequelize Product model

// GET /api/notifications
router.get('/', async (req, res) => {
  try {
    // Find products where quantity <= reorder_level
    const lowStockProducts = await Product.findAll({
      where: {
        quantity: {
          [require('sequelize').Op.lte]: require('sequelize').col('reorder_level')
        }
      }
    });

    // Format notifications
    const notifications = lowStockProducts.map(p => ({
      type: "Low Stock",
      message: `Product ${p.name} (SKU: ${p.sku}) is below reorder level.`,
      date: p.created_at
    }));

    res.json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;