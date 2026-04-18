const express = require("express");
const cookieparser = require("cookie-parser");
const authRouter = require("./router/auth.route");

const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173", // your frontend URL
  credentials: true
}));
app.use(express.json());
app.use(cookieparser());

app.use("/api/auth", authRouter);

module.exports = app;
