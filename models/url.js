const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
    shortId:{
        type: String,
        required: true,
        unique: true,
    },

   // "redirectURL" means original "url"
    redirectURL:{
        type: String,
        required: true,
    },

    //"visitHistory" it willbe a array by it we can saw which time it was clicked
    visitHistory:[{timestamp:{type: Number}}],
},{timestamps:true});

const URL = mongoose.model("URL",urlSchema);

module.exports = URL;