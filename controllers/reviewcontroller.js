const { Company, Review } = require("../models");
const { Op } = require("sequelize");



exports.addReview = async (req, res) => {
  try {
    const { companyName, review, pros, cons, rating } = req.body;

    
    if (!companyName || !review || !rating) {
      return res.status(400).json({
        message: "Company name, review and rating are required"
      });
    }

 
    let company = await Company.findOne({
      where: { name: companyName }
    });

    
    if (!company) {
      company = await Company.create({ name: companyName });
    }

   
    const newReview = await Review.create({
      review,
      pros,
      cons,
      rating,
      CompanyId: company.id
    });

    res.status(201).json({
      message: "Review added successfully",
      review: newReview
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Something went wrong"
    });
  }
};



exports.getCompanyReviews = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        message: "Company name is required"
      });
    }

    const company = await Company.findOne({
      where: {
        name: {
          [Op.like]: `%${name}%`   
        }
      },
      include: Review
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found"
      });
    }

    const reviews = company.Reviews;

    
    let avgRating = 0;

    if (reviews.length > 0) {
      const total = reviews.reduce((sum, r) => sum + r.rating, 0);
      avgRating = (total / reviews.length).toFixed(1);
    }

    res.status(200).json({
      company: company.name,
      avgRating,
      totalReviews: reviews.length,
      reviews
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Something went wrong"
    });
  }
};