const express = require("express");
const router = express.Router();

const { getISS } = require("../controllers/issControllers");

router.get("/", getISS);

module.exports = router;