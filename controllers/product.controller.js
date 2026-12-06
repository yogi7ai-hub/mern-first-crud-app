const Product = require("../models/product.model");

//create a product
const createProduct = async (req, res) => {
  console.log(req.body);
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

//get all products from DB
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (e) {
    console.log("Error while fetching list of products");
    res.status(500).json({ message: e.message });
  }
};

//get product by id
const getProductsById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

//update a product by id
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);

    if (!product) {
      return res.status(404).json({ message: "Product is not found." });
    }

    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

//delete a product by id
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product is not found." });
    }

    res.status(200).json({ message: "Product is deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductsById,
  deleteProduct,
  updateProduct,
};
