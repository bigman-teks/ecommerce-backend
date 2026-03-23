const {Router} = require("express")
const { getProducts, getSingleProduct, createProduct, updateProduct, deleteProduct } = require("../controllers/productController")
const protect = require("../middleware/authMiddleware")
const isAdmin = require("../middleware/adminMiddleware")


const productRouter = Router()

//Public Route
productRouter.get("/", getProducts)
productRouter.get("/:id",getSingleProduct)

//admin routes
productRouter.post("/create",isAdmin,createProduct)
productRouter.put("/:id",isAdmin, updateProduct)
productRouter.delete("/:id",isAdmin,deleteProduct)


module.exports = productRouter