const { Product, Category } = require("../models");
const { Op } = require("sequelize");

// CREATE
exports.createProduct = async (data) => {
  return await Product.create(data);
};

// GET ALL (pagination + search + filter)
exports.getProducts = async ({ page, limit, search, categoryId }) => {
  const offset = (page - 1) * limit;

  const where = {};

  if (search) {
    where.name = { [Op.like]: `%${search}%` };
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  const data = await Product.findAndCountAll({
    where,
    include: Category,
    limit,
    offset,
    order: [["id", "DESC"]],
  });

  return data;
};

// GET BY ID
exports.getById = async (id) => {
  return await Product.findByPk(id, {
    include: Category,
  });
};

// UPDATE
exports.update = async (id, body) => {
  const updated = await Product.update(body, {
    where: { id },
  });

  if (!updated[0]) return null;

  return await Product.findByPk(id);
};

// DELETE
exports.remove = async (id) => {
  return await Product.destroy({
    where: { id },
  });
};