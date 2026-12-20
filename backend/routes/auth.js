const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");

// SIGN UP
router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const haspassword = bcrypt.hashSync(password, 10);
    const user = new User({ email, username, password: haspassword });
    await user.save();

    const { password: _, ...others } = user._doc;
    return res.status(201).json({
      message: "Account created successfully!",
      others,
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "User already Exists" });
  }
});

// SIGN IN
router.post("/signin", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: "Please Sign First" });
    }

    const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Password is Not Correct" });
    }

    const { password, ...others } = user._doc;
    return res.status(200).json({ others });
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Something went wrong" });
  }
});

module.exports = router;