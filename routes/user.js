const express = require("express");
const {handleUserSignUp} = require("../controllers/user")

const router = express.Router();

// Router for "sign-up"
router.post('/',handleUserSignUp);


module.exports= router;