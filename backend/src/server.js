import express from "express"
import dotenv from "dotenv"
dotenv.config()

const app=express()

app.listen(process.env.PORT,()=>{
    console.log(`listening from port ${process.env.PORT}`)
})

app.get("/",(req,res)=>{
    console.log("welcome home");
    res.send(` welcome home`)
    
})