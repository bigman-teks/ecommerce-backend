const Cart = require("../schema/cartSchema");
const Order = require("../schema/orderSchema");



// CREATE ORDER (CHECKOUT)
const createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // calculate total
    let totalPrice = 0;

    cart.items.forEach(item => {
      totalPrice += item.product.price * item.quantity;
    });

    // create order
    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      totalPrice
    });

    // clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET USER ORDERS
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADMIN: GET ALL ORDERS
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("items.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADMIN: UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Order updated",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
}