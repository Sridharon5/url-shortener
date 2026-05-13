const User = require("../models/User");

const registerUser = async (
  req,
  res
) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message:
          "User already exists",
      });
    }

    const user =
      await User.create({
        email,
        password,
      });

    res.status(201).json({
      message:
        "User registered successfully",
      user,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const loginUser = async (
  req,
  res
) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    if (
      user.password !== password
    ) {
      return res.status(400).json({
        message:
          "Invalid credentials",
      });
    }

    res.status(200).json({
      message:
        "Login successful",
      user,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  registerUser,
  loginUser,
};