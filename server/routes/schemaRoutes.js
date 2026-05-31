const express = require("express");
const { getTables, getTableDetails, getRelationships } = require("../controllers/schemaController");

const router = express.Router();

router.get("/tables", getTables);
router.get("/tables/:table", getTableDetails);
router.get("/relationships", getRelationships);

module.exports = router;
