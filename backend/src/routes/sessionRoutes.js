import express from "express"
import { protectRoute } from "../middlewares/protectRoute.js"
import { createSession, endSession, getActiveSession, getMyRecentSession, getSessionById, joinSession } from "../controllers/sessionController.js"
const router=express.Router()

router.post("/",protectRoute,createSession)
router.get("/active",protectRoute,getActiveSession)
router.get("/myRecent",protectRoute,getMyRecentSession)

router.get("/:id",getSessionById)
router.post("/:id/join",joinSession)
router.post("/:id/end",endSession)
export default router