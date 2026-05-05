const { Category } = require("../models");

// CREATE
exports.createCategory = async (req, res) => {
  const data = await Category.create(req.body);
  res.json(data);
};

// READ ALL
exports.getCategories = async (req, res) => {
  const data = await Category.findAll();
  res.json(data);
};

// READ ONE
exports.getCategoryById = async (req, res) => {
  const data = await Category.findByPk(req.params.id);
  res.json(data);
};

// UPDATE
exports.updateCategory = async (req, res) => {
  await Category.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: "Category updated" });
};

// DELETE
exports.deleteCategory = async (req, res) => {
  await Category.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: "Category deleted" });
};