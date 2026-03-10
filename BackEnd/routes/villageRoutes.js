const express = require("express");
const router = express.Router();

const villageController = require("../controllers/villageController");

router.get("/villages", villageController.getVillages);

module.exports = router;