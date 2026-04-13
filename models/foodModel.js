const pool = require("../db");

const createFood = async (name, price, category, description, image) => {
  const result = await pool.query(
    "INSERT INTO foods(name,price,category,description,image) VALUES($1,$2,$3,$4,$5) RETURNING *",
    [name, price, category, description, image]
  );
  return result.rows[0];
};

module.exports = { createFood };