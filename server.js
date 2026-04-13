const express = require("express");
const cors = require("cors");

const authRoutes = require("./Routes/authRoutes");
const foodRoutes = require("./Routes/foodRoute");
const cartRoutes = require("./Routes/CartRoutes");
const orderRoutes = require("./Routes/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/foods",foodRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/orders",orderRoutes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});