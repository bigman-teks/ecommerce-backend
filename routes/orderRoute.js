const {Router} = require("express")
const protect = require("../middleware/authMiddleware")
const isAdmin = require("../middleware/adminMiddleware")
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController")



const orderRoute = Router()


orderRoute.post("/", protect, createOrder)
orderRoute.get("/", protect, getUserOrders)

// admin routes
orderRoute.get("/all", protect, isAdmin, getAllOrders)
orderRoute.put("/:id", protect, isAdmin, updateOrderStatus)

module.exports = orderRoute



