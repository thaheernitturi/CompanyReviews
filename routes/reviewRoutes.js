const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewcontroller");

router.post("/review", reviewController.addReview);
router.get("/company", reviewController.getCompanyReviews);

module.exports = router;