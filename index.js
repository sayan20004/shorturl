const express = require("express");
// We need to tell our app where we keep our "ejs" file.....for that the "path" module
const path = require("path");

// Need URL
const URL = require('./models/url');

// import Connect folder
const { connectMongoDB } = require('./connect');

// import routes
const app = express();
const PORT = 8002;

const urlRoute = require('./routes/url');
// Import static router from "routes" folder "staticRouter.js" file
const staticRoute = require("./routes/staticRouter");
// sign up page er jonno
const userRoute = require("./routes/user");

// ?????????????????????????????????????????
connectMongoDB('mongodb://localhost:27017/short-url')
    .then(() => {
        console.log("MongoDB Connected");
    });

// We need to tell  that which view engine we used...............so we wirte
app.set("view engine","ejs");
// We need to tell our app where we keep our "ejs" file
app.set("views",path.resolve("./views"));


app.use(express.json());
// "home.ejs" e ekta form data ache seta ke pass korar jonno lage-------
// ekhon eta form er data o support korbe
app.use(express.urlencoded({extended:false}));
app.use('/url', urlRoute);
app.use("/user",userRoute);
// Kono kichu "/" theke start hole seta staticRoute use korbe
app.use("/",staticRoute);
app.get('/test', async (req, res) => {
     //??????????????????????????????????????????????????????????
    // To serach all URL in this code
    const allUrls = await URL.find({});

    // home.ejs page theke render korar jonno
    return res.render("home",{
        urls:allUrls,//here we can send any type data
        //like:-----------------------
        name:"Supriya",
    });//"render" use kora hoy kotha theke render kora hobe 
});

// ?????????????????????????????????????????????
app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, {
        $push: {
            visitHistory: {
                timestamp: Date.now(),
            }
        }
    })
    res.redirect(entry.redirectURL);
})


app.listen(PORT, () => {
    console.log(`Server Started at PORT: ${PORT}`);
});