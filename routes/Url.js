const express = require("express");
const router = express.Router();
const {handleGenerateShortUrl, handleGetAnalytics, handleGetByID} = require("../controllers/url")

router.post("/", handleGenerateShortUrl);
router.get("/analytics/:shortId", handleGetAnalytics)
router.get("/:shortId", handleGetByID)

module.exports = router;