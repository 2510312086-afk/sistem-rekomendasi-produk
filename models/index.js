const Sequelize = require("sequelize");
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite",
  logging: false
});

const Product = require("./product")(sequelize, Sequelize.DataTypes);
const Category = require("./category")(sequelize, Sequelize.DataTypes);

Category.hasMany(Product);
Product.belongsTo(Category);

module.exports = { sequelize, Product, Category };

