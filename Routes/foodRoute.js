const express = require("express");

const { getAllFoods, addFood } = require("../controllers/foodController");

const router = express.Router();

router.get("/", getAllFoods);
router.post("/", addFood);

module.exports = router;