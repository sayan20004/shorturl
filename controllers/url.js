
// Import "nanoid"
const shortid = require("shortid");

// import Database
const URL = require("../models/url");

// Thois function will call in routes folder
async function handelGenerateNewShortURL(req, res) {
    const body = req.body;//???????????????????????????????????????????
    if (!body.URL) return res.status(400).json({ error: 'url is required' });
    const shortID = shortid();//
    // dataBase e new URL create
    await URL.create({
        shortId: shortID,
        redirectURL: body.URL,
        visitHistory: [],
    });
    return res.render("home",{
        id:shortID,
    });
};



// Thois function will call in routes folder
async function handleGetAnalytics(req, res) {
    // ??????????????????????????????????????????????
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    });
}

module.exports = {
    handelGenerateNewShortURL,
    handleGetAnalytics,
}