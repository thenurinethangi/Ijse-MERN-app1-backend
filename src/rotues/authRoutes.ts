import { Router} from "express";
import { register,login,myDetails,adminRegister } from "../controller/authController";
import { authenticate } from "../middlewares/auth";
import { authorization } from "../middlewares/authorizeRoles";
import { Role } from "../models/userModel";

const authRouter = Router();

authRouter.post("/register",register);
authRouter.post("/login",login);
authRouter.get("/me",authenticate,myDetails);
authRouter.post("/admin/register",authenticate,authorization([Role.ADMIN]),adminRegister);

export default authRouter;