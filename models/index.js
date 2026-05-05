const sequelize = require("../config/db.config");

// const User = require("./user.model")(sequelize);
const Category = require("./category.model")(sequelize);
const Product = require("./product.model")(sequelize);

// Relations
Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

module.exports = {
  sequelize,
  Category,
  Product,
};

// module.exports = {
//   sequelize,
//   User,
//   Product,
//   Category,
// };