const express = require("express");
const router = express.Router();
const Product = require("../models/product.model.js");
const {
  createProduct,
  getProducts,
  getProductsById,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller.js");

//controller-router connection
router.post("/create", createProduct);
router.get("/all", getProducts);
router.get("/:id", getProductsById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
