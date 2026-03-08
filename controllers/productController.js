const Product = require("../models/Product");
//Use async/await and proper error handling
const createProduct = async(req, res) => {
  const { name, price  , category} = req.body;

   // return after sending response
  if (!name || price == null || !category) {
    return res.status(400).json({
       success: false,
       msg: "Missing Data"
       });
  }

  try {
    const product = await Product.create({name, price, category});
    res.status(201).json({ 
      success: true,
      msg: "Product Created",
      data: product
    });

  }catch (error) {
    res.status(500).json({
      success: false,
      msg: "Server Error",
      error: error.message
    });
  }

  };


const getAllProducts = async (req, res) => {
  try {
    // convert limit from string to number
    const limit =  Number(req.query.limit) || 10;

    const products = await Product.find().limit(limit);
    res.status(200).json({
      //  unified response structure with success, msg, and data
      success: true,
      msg: "Products fetched", 
      data: products 
    });
  } catch (error) {
    // convert console.log to console.error for better error visibility
    console.error(error);
    res.status(500).json({ 
      success: false,
      msg: "Server Error",
      error: error.message
    });
  }
};

module.exports = { createProduct, getAllProducts };
