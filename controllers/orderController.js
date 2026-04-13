const pool = require("../db");
const {
  createOrder,
  addOrderItem,
  getOrdersWithItems,
} = require("../models/orderModel");

const { clearCart } = require("../models/cartModel");

// ✅ VALID STATUSES
const validStatuses = [
  "placed",
  "preparing",
  "out_for_delivery",
  "delivered",
];

// ✅ PLACE ORDER
exports.placeOrder = async (req, res) => {
  try {
    const { user_id, totalAmount, items } = req.body;

    // create order
    const order = await createOrder(user_id, totalAmount);

    // add items
    for (let item of items) {
      await addOrderItem(order.order_id, item.food_id, item.quantity);
    }

    // clear cart
    await clearCart(user_id);

    res.json({
      message: "Order placed successfully",
      order_id: order.order_id,
      status: "placed",
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// ✅ GET ORDERS
exports.getOrders = async (req, res) => {
  try {
    const { user_id } = req.params;

    const orders = await getOrdersWithItems(user_id);

    res.json(orders);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// ✅ UPDATE STATUS (TRACKING)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { order_id } = req.params;
    const { status } = req.body;

    // validate
    if (!validStatuses.includes(status)) {
      return res.status(400).json("Invalid status");
    }

    // check order
    const check = await pool.query(
      "SELECT * FROM orders WHERE order_id=$1",
      [order_id]
    );

    if (check.rows.length === 0) {
      return res.status(404).json("Order not found");
    }

    // update
    await pool.query(
      "UPDATE orders SET status=$1 WHERE order_id=$2",
      [status, order_id]
    );

    res.json({
      message: "Order updated",
      status,
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};