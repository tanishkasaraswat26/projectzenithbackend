const express = require("express");
const router = express.Router();
const { getLocation } = require("../controllers/locationControllers");

router.get("/", getLocation);

module.exports = router;