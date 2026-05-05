const { Product, Category } = require("../models");

// CREATE
exports.createProduct = async (req, res) => {
  const data = await Product.create(req.body);
  res.json(data);
};

// READ ALL
exports.getProducts = async (req, res) => {
  const data = await Product.findAll({ include: Category });
  res.json(data);
};

// READ ONE
exports.getProductById = async (req, res) => {
  const data = await Product.findByPk(req.params.id);
  res.json(data);
};

// UPDATE
exports.updateProduct = async (req, res) => {
  await Product.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: "Product updated" });
};

// DELETE
exports.deleteProduct = async (req, res) => {
  await Product.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: "Product deleted" });
};