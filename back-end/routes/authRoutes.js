import express from "express";
import { login, register , OPTVerifyController , resetOTPController , forgotPasswordController, changePasswordController} from "../controllers/auth-controller.js"


const authRoutes= express.Router();

authRoutes.post("/register", register)
authRoutes.post("/login", login)
authRoutes.post("/otp-verify", OPTVerifyController)
authRoutes.post("/otp-reset", resetOTPController)
authRoutes.post("/forgot-password", forgotPasswordController)
authRoutes.post("/change-password", changePasswordController)



export default authRoutes;