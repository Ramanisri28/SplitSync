
const express = require("express");
const router = express.Router();

const {
    createGroup,
    getMyGroups,
    getGroupById,
    addMember
} = require("../controller/groupController");

const authmiddleware = require("../middleware/authmiddleware");

// Create Group
router.post("/create", authmiddleware, createGroup);

// Get My Groups
router.get("/mygroups", authmiddleware, getMyGroups);

// Get Group By ID
router.get("/:groupId", authmiddleware, getGroupById);

// Add Member
router.post("/:groupId/addmember", authmiddleware, addMember);

module.exports = router;
