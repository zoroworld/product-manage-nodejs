const service = require("../services/category.service");

// CREATE
exports.createCategory = async (req, res) => {
  try {
    const data = await service.createCategory(req.body);

    return res.status(201).json({
      message: "Category created",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// GET ALL WITH PAGINATION
exports.getCategories = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;

    const data = await service.getCategories({
      page: Number(page),
      limit: Number(limit),
      search,
    });

    return res.status(200).json({
      message: "Categories fetched",
      total: data.count,
      data: data.rows,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// GET BY ID

exports.getCategoryById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    return res.status(200).json({
      message: "Category fetched",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};


// UPDATE

exports.updateCategory = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);

    if (!data) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    return res.status(200).json({
      message: "Category updated",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE

exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await service.remove(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    return res.status(200).json({
      message: "Category deleted",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};