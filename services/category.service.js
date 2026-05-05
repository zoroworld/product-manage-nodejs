const { Category } = require("../models");
const { Op } = require("sequelize");

// CREATE
exports.createCategory = async (data) => {
  return await Category.create(data);
};

// GET ALL (pagination + search)
exports.getCategories = async ({ page, limit, search }) => {
  const offset = (page - 1) * limit;

  const where = search
    ? { name: { [Op.like]: `%${search}%` } }
    : {};

  const data = await Category.findAndCountAll({
    where,
    limit,
    offset,
    order: [["id", "DESC"]],
  });

  return data;
};

// GET ONE
exports.getById = async (id) => {
  return await Category.findByPk(id);
};

// UPDATE
exports.update = async (id, body) => {
  const updated = await Category.update(body, {
    where: { id },
  });

  if (!updated[0]) return null;

  return await Category.findByPk(id);
};

// DELETE
exports.remove = async (id) => {
  return await Category.destroy({
    where: { id },
  });
};