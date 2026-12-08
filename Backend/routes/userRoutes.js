const express = require("express")
const router = express.Router();

const { getusers, getuserbyId, uploadProfilePhoto, getProfilePhoto} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware");
const { updateuserprofile } = require("../controller/userController");
const upload = require("../middleware/uploadmiddleware");


router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)

router.patch("/updateuserprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
    
)

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
)

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)
module.exports = router;