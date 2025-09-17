// models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  images: [String],  // ✅ array of image URLs
  originalPrice: Number,
  discount: Number,
});

module.exports = mongoose.model("Product", productSchema);
