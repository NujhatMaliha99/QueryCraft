const express = require("express");
const {
  getDashboardSummary,
  getDepartmentStats,
  getEnrollmentStats
} = require("../controllers/analyticsController");

const router = express.Router();

router.get("/summary", getDashboardSummary);
router.get("/departments", getDepartmentStats);
router.get("/enrollments", getEnrollmentStats);

module.exports = router;
