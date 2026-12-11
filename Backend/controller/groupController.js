
const Group = require("../models/group");
const User = require("../models/user");

// Create Group
const createGroup = async(req, res) => {
    try {
        const { name, description } = req.body;

        const group = await Group.create({
            name,
            description,
            createdBy: req.user.id,
            members: [req.user.id]
        });

        res.status(201).json({
            success: true,
            message: "Group created successfully",
            data: group
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get My Groups
const getMyGroups = async(req, res) => {
    try {
        const groups = await Group.find({
            members: req.user.id
        })
        .populate("createdBy", "name email")
        .populate("members", "name email");

        res.status(200).json({
            success: true,
            message: "Groups fetched successfully",
            data: groups
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Group By ID
const getGroupById = async(req, res) => {
    try {
        const { groupId } = req.params;

        const group = await Group.findById(groupId)
            .populate("createdBy", "name email")
            .populate("members", "name email");

        if(!group) {
            return res.status(404).json({
                success: false,
                message: "Group not found"
            });
        }

        const isMember = group.members.some(
            (member) => member._id.toString() === req.user.id.toString()
        );

        if(!isMember) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this group"
            });
        }

        res.status(200).json({
            success: true,
            message: "Group fetched successfully",
            data: group
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Add Member
const addMember = async(req, res) => {
    try {
        const { groupId } = req.params;
        const { email } = req.body;

        const group = await Group.findById(groupId);

        if(!group) {
            return res.status(404).json({
                success: false,
                message: "Group not found"
            });
        }

        if(group.createdBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Only group creator can add members"
            });
        }

        const user = await User.findOne({ email });

        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if(group.members.some(
            member => member.toString() === user._id.toString()
        )) {
            return res.status(400).json({
                success: false,
                message: "User is already a member"
            });
        }

        group.members.push(user._id);

        await group.save();

        res.status(200).json({
            success: true,
            message: "Member added successfully",
            data: group
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createGroup,
    getMyGroups,
    getGroupById,
    addMember
};
