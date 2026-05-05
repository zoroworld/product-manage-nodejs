const { User, Product, Category } = require("./index");

function applyAssociations() {
  // User → Product
  User.hasMany(Product, { foreignKey: "userId" });
  Product.belongsTo(User, { foreignKey: "userId" });

  // Category → Product
  Category.hasMany(Product, { foreignKey: "categoryId" });
  Product.belongsTo(Category, { foreignKey: "categoryId" });
}

module.exports = applyAssociations;

