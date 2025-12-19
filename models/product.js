module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Product", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: DataTypes.STRING,
    price: DataTypes.FLOAT,
    rating: DataTypes.FLOAT,
    popularity: DataTypes.FLOAT,
    image: DataTypes.STRING
  });
};
