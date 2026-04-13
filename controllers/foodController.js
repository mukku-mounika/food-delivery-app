const pool = require("../db");
const { createFood } = require("../models/foodModel");

exports.getAllFoods = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM foods");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.addFood = async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;
    const food = await createFood(name, price, category, description, image);
    res.json(food);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.deleteFood = async (req, res) => {
  try {
    await pool.query("DELETE FROM foods WHERE food_id=$1", [req.params.id]);
    res.json("Deleted");
  } catch (err) {
    res.status(500).json(err.message);
  }
};