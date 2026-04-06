const Product = require("../models/Product");


const addProductPage = (req, res) => {
  res.render("addProduct");
};


const addProduct = async (req, res) => {
  try {
    const { name, price, image } = req.body;
    await Product.create({ name, price, image });
    res.redirect("/product");
  } catch (error) {
    console.error("Add Product Error:", error.message);
    res.redirect("/add-product");
  }
};


const editProductPage = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.redirect('/product');
    res.render("editProduct", { product });
  } catch (error) {
    console.error("Edit Product Error:", error.message);
    res.redirect("/product");
  }
};


const updateProduct = async (req, res) => {
  try {
    const { name, price, image } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, image });
    res.redirect("/product");
  } catch (error) {
    console.error("Update Product Error:", error.message);
    res.redirect("/product");
  }
};


const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/product");
  } catch (error) {
    console.error("Delete Product Error:", error.message);
    res.redirect("/product");
  }
};

module.exports = {
  addProductPage,
  addProduct,
  editProductPage,
  updateProduct,
  deleteProduct
};
