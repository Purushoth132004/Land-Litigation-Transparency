const express = require("express");
const router = express.Router();

const litigationController = require("../controllers/litigationController");

router.get("/land-litigation", litigationController.getLandLitigation);

module.exports = router;