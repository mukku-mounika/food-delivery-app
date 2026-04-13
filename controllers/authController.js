const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail } = require("../models/userModel");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(400).json("Email already exists");
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, hashed);

    res.json(user);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json("Invalid password");

    const token = jwt.sign(
      { user_id: user.user_id },
      "secretkey",
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user_id: user.user_id,
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};