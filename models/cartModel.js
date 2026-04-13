const pool = require("../db");

const addCartItem = async (user_id, food_id, quantity) => {
  const existing = await pool.query(
    "SELECT * FROM cart WHERE user_id=$1 AND food_id=$2",
    [user_id, food_id]
  );

  if (existing.rows.length > 0) {
    const result = await pool.query(
      "UPDATE cart SET quantity=quantity+$1 WHERE user_id=$2 AND food_id=$3 RETURNING *",
      [quantity, user_id, food_id]
    );
    return result.rows[0];
  }

  const result = await pool.query(
    "INSERT INTO cart(user_id,food_id,quantity) VALUES($1,$2,$3) RETURNING *",
    [user_id, food_id, quantity]
  );

  return result.rows[0];
};

const getItems = async (user_id) => {
  const result = await pool.query(
    `SELECT c.food_id,c.quantity,f.name,f.price,f.image
     FROM cart c
     JOIN foods f ON c.food_id=f.food_id
     WHERE c.user_id=$1`,
    [user_id]
  );
  return result.rows;
};

const clearCart = async (user_id) => {
  await pool.query("DELETE FROM cart WHERE user_id=$1", [user_id]);
};

module.exports = { addCartItem, getItems, clearCart };