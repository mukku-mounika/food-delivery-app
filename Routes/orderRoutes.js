const pool = require("../db");
const express = require("express");
const {
  placeOrder,
  getOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const router = express.Router();

router.post("/", placeOrder);

router.get("/:user_id", getOrders);

router.put("/:order_id", updateOrderStatus);
// routes/orderRoutes.js

router.get("/admin", async (req, res) => {
  const result = await pool.query("SELECT * FROM orders ORDER BY order_id DESC");
  res.json(result.rows);
});

module.exports = router;