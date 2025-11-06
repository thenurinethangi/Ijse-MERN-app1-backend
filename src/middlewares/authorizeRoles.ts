import { Request,Response,NextFunction } from "express";
import { Role } from "../models/userModel";
import { AuthRequest } from "./auth";

export const authorization = (allowedRoleList: Role[]) => {
    
    return (req: AuthRequest, res: Response, next: NextFunction) => {

        const roles = req.roles;

        if(!roles){
            res.status(403).json({message: 'Unauthorized!', data: null});
            return;
        }

        for (let i = 0; i < roles.length; i++) {
            const role = roles[i];

            if(allowedRoleList.includes(role)){
                next();
                return;
            }  
        }

        res.status(403).json({message: 'Unauthorized!', data: null});
        return;

    }
}