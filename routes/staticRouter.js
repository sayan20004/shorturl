const express = require("express");
const { route } = require("./url");
// FIX: Import the URL model
const URL = require("../models/url"); 
//For Router
const router = express.Router();

router.get("/",async(req,res)=>{
    const allUrls = await URL.find({});
    return res.render("home",{
        urls: allUrls,
    });
})

router.get("/signup",(req,res)=>{
    return res.render("signup");
});

module.exports= router;