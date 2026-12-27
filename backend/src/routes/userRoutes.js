import express from "express"
import { getStreamToken, getUserById, testStream } from "../controllers/userController.js";
import { protectRoute } from "../middlewares/protectRoute.js";

const router=express.Router()
router.get("/test-stream",protectRoute,testStream );
router.get("/users/:id",protectRoute,getUserById );
router.get("/token",protectRoute,getStreamToken)


export default router