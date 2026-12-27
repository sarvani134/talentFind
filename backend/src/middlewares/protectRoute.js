 import {getAuth} from "@clerk/express"
import User from "../models/User.js"

 export const protectRoute=
   
    async(req,res,next)=>{
        try{
            const {userId}=getAuth(req)
          if (!userId) {
            return res.status(401).json({
                msg: "Unauthorized - Invalid token"
            });
        }
         const user = await User.findOne({ clerkId: userId });

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        // Attach the MongoDB user to the request
        req.user = user;

        next();

        }
        catch(err){
            console.log(err)
        }
    }
 