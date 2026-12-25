
import {StreamChat} from "stream-chat"
import dotenv from "dotenv"
dotenv.config()
if(!process.env.STREAM_API_KEY || !process.env.STREAM_API_SECRET){
    console.log("doesnt contain the req environment variables")
    throw new Error("Missing Stream environment variables"); 
}

export const chatClient=StreamChat.getInstance(process.env.STREAM_API_KEY,process.env.STREAM_API_SECRET)
// uspsert means update and insert
export const upsertUser=async(userData)=>{
    try{
        await chatClient.upsertUser(userData)
                return userData
    }
    catch(err){
        console.log(err)
    }
}

export const deleteStreamUser=async(userId)=>{
    try{
        await chatClient.deleteUser(userId)
                console.log(`stream user deleted...`)
    }
    catch(err){
        console.log(err)
    }
}

