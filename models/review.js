const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Review = sequelize.define("Review", {
  review: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pros: {
    type: DataTypes.STRING,
  },
  cons: {
    type: DataTypes.STRING,
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5
    }
  }
});

module.exports = Review;