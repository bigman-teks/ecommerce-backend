const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./mongodb/db")
const protect = require("./middleware/authMiddleware")
const isAdmin = require("./middleware/adminMiddleware")
const productRouter = require("./routes/productRoute")
const authRouter = require("./routes/authRoute")
const cartRouter = require("./routes/cartRoute")
const orderRoute = require("./routes/orderRoute")

const server = express()

// connect database
connectDB()

// middleware
server.use(cors())
server.use(express.json())
server.use(express.urlencoded({ extended: true }))

// test route
server.get("/", (req, res) => {
  res.send("E-commerce API running...")
})

server.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message
  });
});

server.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user
  })
})

server.get("/api/admin", protect, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin" })
})

//Route
server.use("/api/user", authRouter)
server.use("/api/products",productRouter)
server.use("/api/cart",cartRouter)
server.use("/api/orders", orderRoute)

const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})