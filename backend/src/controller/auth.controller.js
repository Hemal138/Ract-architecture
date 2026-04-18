const authModel = require("../model/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const blocklistModel = require("../model/blocklist.model");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    const existingUser = await authModel.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({
          message: "Username already exists.",
        });
      }

      if (existingUser.email === email) {
        return res.status(400).json({
          message: "Email already exists.",
        });
      }
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await authModel.create({
      username,
      email,
      password: hash,
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token);
    res.status(201).json({
      message: "User successfully registered.",
      user,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error. Please try again later.",
    });
  }
};

const login = async (req, res) => {
  try {
    const { emailOrusername, password } = req.body;

    if (!emailOrusername || !password) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    // 🔥 Find user (email OR username)
    const user = await authModel
      .findOne({
        $or: [{ email: emailOrusername }, { username: emailOrusername }],
      })
      .select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 🔥 Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 🔥 Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // 🔥 Set cookie
    res.cookie("token", token);

    res.status(200).json({
      message: "User successfully logged in.",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error. Please try again later.",
    });
  }
};

const getme = async (req, res) => {
  const userId = req.userId;
//   console.log("userId", userId);

  const user = await authModel.findOne({ _id: userId });

  res.status(200).json({
    message: "user successfully fetched.",
    user,
  });
};

const logout = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized user",
    });
  }

  try {
    const blocklistToken = await blocklistModel.create({
      blocktoken: token,
    });

    res.clearCookie("token");

    res.status(200).json({
      message: "User successfully logged out.",
    });

  } catch (err) {
    return res.status(500).json({
      message: "Internal server error. Please try again later.",
    });
  }
};

module.exports = { register, login, getme, logout };
