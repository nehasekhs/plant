const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

// 📌 Add item to cart
router.post("/add", async (req, res) => {
  try {
    const { userId, productId, name, image, price, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({ productId, name, image, price, quantity: quantity || 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Remove item from cart
// 🗑️ Remove item from cart
router.delete("/:id", requireUserId, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const item = await Cart.findOneAndDelete({ _id: id, userId });
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json({ message: "Item removed successfully" });
  } catch (err) {
    console.error("❌ Error removing cart item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// 📌 Get user cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { userId: req.params.userId, items: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
