require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());



async function connectDB() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("connect Database");

  }catch (error) {
    console.error("Database connection error:", error);
    process.exit(1); 
  }
}
connectDB();


app.use("/api", productRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
