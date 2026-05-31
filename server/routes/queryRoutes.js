const express = require("express");
const { runQuery, getSampleQueries } = require("../controllers/queryController");

const router = express.Router();

router.post("/run", runQuery);
router.get("/samples", getSampleQueries);

module.exports = router;
