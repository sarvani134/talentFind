import { chatClient, streamClient } from "../lib/stream.js"
import Session from "../models/Session.js"

export const getSessionById=async(req,res)=>{
    try{
            const {id}=req.params
            const session=await Session.findById({id})
            .populate("host","username profileImage email clerkId")
            if(session==null){
                return res.status(404).json({msg:"Session not found"})

            }

            return res.status(200).json({session})

    }
    catch(err){
        console.log(err)
    }

}
export const endSession=async(req,res)=>{
    try{
        const {id}=req.params
        const userId=req.user._id
         const session=await Session.findById({id})
         if(!session){
             return res.status(404).json({msg:"Session not created"})
         }
         if(userId.toString()!=session.host.toString()){
            return res.status(403).json({msg:"Only host can delete the session"})

         }
         if(session.status==="completed"){
              return res.status(403).json({msg:"session is already completed"})
         }
         
            
            // for deleting the video call
            const call=streamClient.video.call("default",session.callId)
            await call.delete({hard:true})
            // for deleting the chat channel
            const channel=chatClient.channel("messaging",session.callId)
            await channel.delete()
            session.status="completed"
            await session.save()
              return res.status(200).json({msg:"session is successfully ended"})

    }
    catch(err){

    }
    
}
export const joinSession=async(req,res)=>{
    try{
        const {id}=req.params
        const userId=req.user._id
        const clerkId=req.user.clerkId
        const session=await Session.findById(id)
         if(session==null){
                return res.status(404).json({msg:"Session not found"})

            }
            if(session.participant){
                 
                return res.status(404).json({msg:"Room is full"})

                        }
                        if(session.host.toString()==userId.toString()){
                               return res.status(404).json({msg:"Host cannot join as a participant"})
                        }
                        session.participant=userId
                        await session.save()
                        const channel=chatClient.channel("messaging",session.callId)
                        await channel.addMembers([clerkId])
                             
                return res.status(404).json({session})


    }
    catch(err){
        console.log(err)
    }
    
}
export const createSession=async(req,res)=>{
    try{
        const {problem,difficulty}=req.body
        const userId=req.user._id
        const clerkId=req.user.clerkId
        if(!problem || !difficulty){
            return res.status(400).json({msg:"The problem and difficulty have to be given"})

        }
        const callId=`session_${Date.now()}_${(Math.random()*36).toString().substring(7)}`
        // to make the chat
            const session=await Session.create({problem,difficulty,host:userId,callId})
            // to make the video call
            await streamClient.video.call("default",callId).getOrCreate({
                data:{
                    created_by_id:clerkId,
                    custom:{problem,difficulty,sessionId:session._id.toString()}
                }
            })
           const channel= chatClient.channel("messaging",callId,{
                name:`${problem} Session`,
                created_by_id:clerkId,
                members:[clerkId]
            })
            await channel.create()
            return res.status(201).json({session})
    }
    catch(err){
        console.log(err)
    }
    
}
export const getActiveSession=async(req,res)=>{
    try{
       const sessions= await Session.find({status:"active"})
       .populate("host","username profileImage email clerkId")
       .sort({createdAt:-1})
       .limit(20)
       return res.status(200).json({sessions})
    }
    catch(err){
        console.log(err)
    }
    
}
export const getMyRecentSession=async(req,res)=>{
     try{
        // all my completed sessions with me either as participant or host

        const userId=req.user._id
       const sessions= await Session.find({status:"completed",$or:[{host:userId},{participant:userId}]})
       .populate("host","username profileImage email clerkId")
       .sort({createdAt:-1})
       .limit(20)
       return res.status(200).json({sessions})
    }
    catch(err){
        console.log(err)
    }

    
}