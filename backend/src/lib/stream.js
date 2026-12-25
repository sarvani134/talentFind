
import {StreamChat} from "stream-chat"
import dotenv from "dotenv"
dotenv.config()
console.log("API KEY exists:", !!process.env.STREAM_API_KEY);
console.log("API SECRET exists:", !!process.env.STREAM_API_SECRET);
if(!process.env.STREAM_API_KEY || !process.env.STREAM_API_SECRET){
    console.log("doesnt contain the req environment variables")
    throw new Error("Missing Stream environment variables"); 
}

export const chatClient=StreamChat.getInstance(process.env.STREAM_API_KEY2,process.env.STREAM_API_SECRET2)
// uspsert means update and insert
export const upsertUser=async(userData)=>{
    try{
        await chatClient.updateUsers({
            users: {
                [userData.id]: userData
            }
        })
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
        await chatClient.deleteUser(userId);
        console.log("Stream user deleted:", userId);
    } catch (err) {
        console.error("Stream deletion failed:", err);
        throw err;
    }
};
