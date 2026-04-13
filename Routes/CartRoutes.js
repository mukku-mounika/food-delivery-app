const express = require("express");

const{addToCart, getCart, clearCartController} = require("../controllers/cartController");
const router = express.Router();

router.post("/", addToCart);
router.get("/:user_id", getCart);
router.delete("/:user_id", clearCartController)

module.exports = router;