import { clerkClient } from "@clerk/express";
import { chatClient } from "../lib/stream.js";
import User from "../models/User.js";
export const getUserById=async (req, res) => {
    try {
        const user = await User.findOne({
            clerkId: req.params.id
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export const testStream=async (req, res) => {
    try {
        const response = await chatClient.queryUsers(
            {},
            {},
            { limit: 10 }
        );

        res.json({
            success: true,
            users: response.users
        });

    } catch (error) {
        console.error("Stream test failed:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


export const getStreamToken = async (req, res) => {
    try {
        const user = req.user;

        const token = chatClient.generateUserToken({
            user_id: user.clerkId
        });

        res.status(200).json({
            success: true,
            token
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


