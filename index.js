require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js");
const app = express();

//middleware
app.use(express.json()); // middleware as node can't send json by default

//routes
app.use("/api/products", productRoute);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to db..");
    app.listen(3000, () => {
      console.log("Server is listening to the port 3000.");
    });
  })
  .catch((e) => console.log("Error connecting db.." + e));
