import { Request,Response } from "express";
import { Role, Status, User } from "../models/userModel";
import bcrypt from "bcryptjs"
import { signAccessToken } from "../util/token";
import { AuthRequest } from "../middlewares/auth";

// user registration
export const register = async (req: Request,res: Response) =>{

    const {firstname, lastname, email, password, role} = req.body;

    if (!firstname || !lastname || !email || !password || !role){
        res.status(409).json({message: 'Invalid data!', data: null});
        return;
    }

    //hashed the password
    const hashedPassword = await bcrypt.hash(password,10);

    if (role == Role.ADMIN){
        res.status(400).json({message: 'Invalid role', data: null});
        return;
    }

    else if (role == Role.AUTHOR){

        const newUser = new User({
            firstname: firstname,
            lastname: lastname,
            email: email,
            password: hashedPassword,
            role: [role],
            approved: Status.PENDING
        });

        const savedUser = await newUser.save();

        try{
            res.status(202).json({message: 'Author Registed Successfully!', data: {"id": savedUser._id,"firstname": savedUser.firstname,"lastname": savedUser.lastname,"email": savedUser.email,"role": savedUser.role,"approved": savedUser.approved}});
        }
        catch (err: any){
            res.status(500).json({message: err.message, data: null});
        }
    }
    else if (role == Role.USER){
        
        const newUser = new User({
            firstname: firstname,
            lastname: lastname,
            email: email,
            password: hashedPassword,
            role: [role],
            approved: Status.APPROVED
        });

        try{
            const savedUser = await newUser.save();res.status(202).json({message: 'User Registed Successfully!', data: {"id": savedUser._id,"firstname": savedUser.firstname,"lastname": savedUser.lastname,"email": savedUser.email,"role": savedUser.role,"approved": savedUser.approved}});
        }
        catch (err: any){
            res.status(500).json({message: err.message, data: null});
        }
    }
}

export const login = async (req: Request,res: Response) =>{

    const {email, password} = req.body;

    if (!email || !password){
        res.status(409).json({message: 'Email and Password Required!', data: null});
        return;
    }

    const userindb = await User.findOne({email: email});

    if (!userindb){
        res.status(404).json({message: 'User not found!', data: null});
        return;
    }

    if (!await bcrypt.compare(password,userindb.password)){
        res.status(404).json({message: 'password Inccorrct!', data: null});
        return;
    }

    const jwtToken = signAccessToken(userindb);

    res.status(202).json({message: 'login successfull!', data: {jwtToken}});
    return;
}

export const myDetails = async (req: AuthRequest,res: Response) =>{
    
    if(!req._id){
        res.status(404).json({message: 'Please Login!', data: null});
        return;
    }

    const user = await User.findOne({_id: req._id});
    if (!user){
        res.status(404).json({message: 'Please Register!', data: null});
        return;
    }

    res.status(202).json({message: 'Successfully Load User Details!', data: {"id": user._id,"firstname": user.firstname,"lastname": user.lastname,"email": user.email,"role": user.role,"approved": user.approved}});
    return; 
}

export const adminRegister = async (req: AuthRequest,res: Response) =>{
    
    const {firstname, lastname, email, password} = req.body;

    if (!firstname || !lastname || !email || !password){
        res.status(409).json({message: 'Invalid data!', data: null});
        return;
    }

    const user = await User.findOne({email: email});
    if(user){
        res.status(400).json({message: 'Admin with this email already exist!', data: null});
        return;
    }

    //hashed the password
    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = new User({
        firstname: firstname,
        lastname: lastname,
        email: email,
        password: hashedPassword,
        role: [Role.ADMIN],
        approved: Status.APPROVED
    });

    const savedUser = await newUser.save();

    res.status(202).json({message: 'Author Registed Successfully!', data: {"id": savedUser._id,"firstname": savedUser.firstname,"lastname": savedUser.lastname,"email": savedUser.email,"role": savedUser.role,"approved": savedUser.approved}});
}