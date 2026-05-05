const service = require("../services/product.service");

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const data = await service.createProduct(req.body);

    return res.status(201).json({
      message: "Product created",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// GET ALL
exports.getProducts = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 10,
      search = "",
      categoryId,
    } = req.query;

    const data = await service.getProducts({
      page: Number(page),
      limit: Number(limit),
      search,
      categoryId,
    });

    return res.status(200).json({
      message: "Products fetched",
      total: data.count,
      page:Number(page),
      data: data.rows,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// GET BY ID

exports.getProductById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product fetched",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};


// UPDATE

exports.updateProduct = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);

    if (!data) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product updated",
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE

exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await service.remove(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product deleted",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};