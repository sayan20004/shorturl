const express = require("express");

//Import all function from "controllers" folders
const {handelGenerateNewShortURL,handleGetAnalytics} = require("../controllers/url");
const router = express.Router();


// "post"route er opor kaj korar jonno
router.post("/",handelGenerateNewShortURL);

// This for "analytics route"
router.get("/analytics/:shortId",handleGetAnalytics);
module.exports = router;