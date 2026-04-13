const { addCartItem, getItems, clearCart } = require("../models/cartModel");

exports.addToCart = async (req, res) => {
  try {
    const { user_id, food_id, quantity } = req.body;
    const result = await addCartItem(user_id, food_id, quantity);
    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getCart = async (req, res) => {
  try {
    const items = await getItems(req.params.user_id);
    res.json(items);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.clearCartController=async(req,res)=>{
  try{
    await clearCart(req.params.user_id);
    res.json("Cart cleared");
  }
  catch(err){
    res.status(500).json(err.message);
  }
;
}