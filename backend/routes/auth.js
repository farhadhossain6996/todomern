const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require('bcrypt');
// SIGN IN
router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const haspassword = bcrypt.hashSync(password, 10);
    const user = new User({ email, username, password:haspassword });
    await user.save();

    res.status(200).json({ user: user });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "User already Exists " });
  }
});

module.exports = router;



