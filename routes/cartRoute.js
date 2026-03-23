const {Router} = require("express")
const protect = require("../middleware/authMiddleware")
const { addToCart, getCart, updateCartItem, removeFromCart } = require("../controllers/cartController")



const cartRouter = Router()

// all routes are protected
cartRouter.post("/add", protect, addToCart)
cartRouter.get("/", protect, getCart)
cartRouter.put("/update", protect, updateCartItem)
cartRouter.delete("/remove/:productId", protect, removeFromCart)




module.exports = cartRouter