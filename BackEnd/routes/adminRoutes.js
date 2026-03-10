const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const landController = require("../controllers/landController");
router.post("/add-case",adminController.addCase);
router.post("/map-case-land", adminController.mapCaseToLand);
router.post("/add-land", landController.addLandParcel);

module.exports = router;