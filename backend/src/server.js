import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js"
import { clerkMiddleware } from "@clerk/express";
import path from 'path'
import User from "./models/User.js";
import cors from "cors"
import { serve } from "inngest/express";
import { deleteUser, inngest, syncUser } from "./lib/inngest.js";
dotenv.config()
import { chatClient } from "./lib/stream.js";
import router from "./routes/userRoutes.js";
// path resolve will give the absolute path
const __dirname=path.resolve()

const app=express()
app.use(express.json())
app.use(cors())
app.use(clerkMiddleware())
// register ingest functions
app.use("/api/inngest",serve({
    client:inngest,
    functions:[syncUser,deleteUser]
}))
app.use("/api",router)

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



