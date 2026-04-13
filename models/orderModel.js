const pool = require("../db");

// ✅ Create Order
const createOrder = async (userId, totalAmount) => {
  const result = await pool.query(
    `INSERT INTO orders(user_id, total_amount, status)
     VALUES($1, $2, 'placed')
     RETURNING *`,
    [userId, totalAmount]
  );

  return result.rows[0];
};

// ✅ Add Order Items
const addOrderItem = async (orderId, foodId, quantity) => {
  await pool.query(
    `INSERT INTO order_items(order_id, food_id, quantity)
     VALUES($1, $2, $3)`,
    [orderId, foodId, quantity]
  );
};

// ✅ Get Orders with Items
const getOrdersWithItems = async (user_id) => {
  const result = await pool.query(
    `
    SELECT 
      o.order_id,
      o.total_amount,
      o.status,
      o.created_at,
      json_agg(
        json_build_object(
          'food_id', f.food_id,
          'name', f.name,
          'quantity', oi.quantity
        )
      ) AS items
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN foods f ON oi.food_id = f.food_id
    WHERE o.user_id = $1
    GROUP BY o.order_id
    ORDER BY o.created_at DESC
    `,
    [user_id]
  );

  return result.rows;
};

module.exports = {
  createOrder,
  addOrderItem,
  getOrdersWithItems,
};