const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    // price should be a number not string for calculations 
    type: Number,
    required: true,
  },
  category: {
    type: String,
    default: "General",
  },
  // add time stamps beacause  it Automatically track createdAt & updatedAt
} , { timestamps: true });

const Product = mongoose.model("Product", productSchema);
module.exports = Product;