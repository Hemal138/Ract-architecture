const jwt = require("jsonwebtoken");
const blocklistModel = require("../model/blocklist.model");

const verifyUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(400).json({
      message: "Unauthorized token",
    });
  }

  const isTokenBlacklisted = await blocklistModel.findOne({
    blocktoken: token,
  });

  // console.log(isTokenBlacklisted);

  if (isTokenBlacklisted) {
    return res.status(400).json({
      message: "Unauthorized User.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.jWT_SECRET);
    // console.log(decoded);

    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.stuts(401).json({
      message: "Please login agin.  ",
    });
  }
};

module.exports = verifyUser;
