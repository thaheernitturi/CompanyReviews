const Company = require("./company");
const Review = require("./review");

Company.hasMany(Review);
Review.belongsTo(Company);

module.exports = { Company, Review };