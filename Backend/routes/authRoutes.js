const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers} = require("../controller/authController")



router.post("/",registerUser);
router.post("/login", loginUser);
// router.get("/getusers",getusers);



module.exports = router;