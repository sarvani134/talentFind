import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js"
import path from 'path'
import User from "./models/User.js";
import cors from "cors"
import { serve } from "inngest/express";
import { deleteUser, inngest, syncUser } from "./lib/inngest.js";
dotenv.config()
// path resolve will give the absolute path
const __dirname=path.resolve()

const app=express()
app.use(express.json())
app.use(cors())
// register ingest functions
app.use("/api/inngest",serve({
    client:inngest,
    functions:[syncUser,deleteUser]
}))
app.get("/api/users/:id", async (req, res) => {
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
});
import { chatClient } from "./lib/stream.js";

app.get("/api/test-stream", async (req, res) => {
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
});
app.get("/",(req,res)=>{
    console.log("welcome home");
    res.send(` welcome home`)
    
})
const startServer=async()=>{
    try{
       await connectDB()
        app.listen(process.env.PORT,()=>{
    console.log(`listening from port ${process.env.PORT}`)
   
    
            })


    }
    catch(err){
        console.log(err)
    }
}
startServer()



