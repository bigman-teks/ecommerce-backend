const {Router} = require("express")
const { registerUser, loginUser, forgotPassword, resetPassword } = require("../controllers/authControllers")



const authRouter = Router()


authRouter.post("/register", registerUser)
authRouter.post("/login", loginUser)
authRouter.post("/forgot-password", forgotPassword)
authRouter.post("/reset-password/:token", resetPassword)

module.exports = authRouter
