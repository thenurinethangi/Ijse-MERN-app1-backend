import { IUser } from "../models/userModel";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config();

const secretkey = process.env.JWT_SECRET_KEY || '5c3c5562eb4b0716dc77daf39b9b9b15'

export const signAccessToken = (user: IUser): string => {
    
    return jwt.sign({sub: user._id.toString(), roles: user.role}, secretkey, {expiresIn: '30m'});
}