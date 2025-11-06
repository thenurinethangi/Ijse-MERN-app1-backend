import { Request,Response,NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from 'dotenv'
import { Role } from "../models/userModel";
dotenv.config()

const secretkey = process.env.JWT_SECRET_KEY || '5c3c5562eb4b0716dc77daf39b9b9b15';

export interface AuthRequest extends Request{
    _id?: string,
    roles?: Role[]
}

export interface AuthPayload extends JwtPayload{
    email?: string,
    roles?: Role[]
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({message: 'No token provided!', data: null});
    }

    const jwtToekn = authHeader.split(' ')[1];

    try{
        const payload = jwt.verify(jwtToekn,secretkey) as AuthPayload;
        req._id = payload.sub as string;
        req.roles = payload.roles;
        next();
    }
    catch (err: any){
        res.status(401).json({message: 'Invalid Token!', data: null});
        return;
    }

}