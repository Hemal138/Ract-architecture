const express = require("express")
const {register, login, getme, logout} = require("../controller/auth.controller")
const verifyUser = require("../middleware/verufyUser.middleware")
const authRouter = express.Router()

authRouter.post("/register",register)
authRouter.post("/login",login)
authRouter.get("/getme", verifyUser, getme)
authRouter.post("/logout", logout)

module.exports = authRouter