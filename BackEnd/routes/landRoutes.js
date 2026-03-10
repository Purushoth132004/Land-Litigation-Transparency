const express = require("express");
const router = express.Router();

const landController = require("../controllers/landController");

router.get("/land", landController.getLandParcels);
router.get("/land/:id", landController.getLandById);

module.exports = router;