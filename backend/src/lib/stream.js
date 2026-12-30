
import { StreamClient } from "@stream-io/node-sdk"
import dotenv from "dotenv"
dotenv.config()
console.log("API KEY exists:", !!process.env.STREAM_API_KEY);
console.log("API SECRET exists:", !!process.env.STREAM_API_SECRET);
if(!process.env.STREAM_API_KEY || !process.env.STREAM_API_SECRET){
    console.log("doesnt contain the req environment variables")
    throw new Error("Missing Stream environment variables"); 
}

export const chatClient = new StreamClient(
    process.env.STREAM_API_KEY,
    process.env.STREAM_API_SECRET
)
// this is for the video calls
export const streamClient=new StreamClient(process.env.STREAM_API_KEY,process.env.STREAM_API_SECRET)

export const upsertUser = async (userData) => {
    try{
        await chatClient.upsertUsers([userData])
        console.log(`User ${userData.id} added or updated in Stream successfully`)
        return userData
    }
    catch(err){
        console.error(`Failed to add or update user ${userData.id} in Stream:`, err)
        throw err
    }
}

export const deleteStreamUser = async (userId) => {
    try {
        await chatClient.deleteUsers({ user_ids: [userId] });
        console.log("Stream user deleted:", userId);
    } catch (err) {
        console.error("Stream deletion failed:", err);
        throw err;
    }
};
