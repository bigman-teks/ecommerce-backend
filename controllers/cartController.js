const Cart = require("../schema/cartSchema")


//  ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user.id });

    // if no cart, create one
    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: []
      });
    }

    // check if product already in cart
    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      // update quantity
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      // add new item
      cart.items.push({
        product: productId,
        quantity: quantity || 1
      });
    }

    await cart.save();

    res.json({
      message: "Item added to cart",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 📃 GET USER CART
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    res.json(cart || { items: [] });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✏️ UPDATE QUANTITY
const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });

    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (item) {
      item.quantity = quantity;
      await cart.save();
    }

    res.json(cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// REMOVE ITEM
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    cart.items = cart.items.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();

    res.json({
      message: "Item removed",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart
};