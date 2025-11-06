import mongoose,{Document,Schema} from "mongoose";

export enum Role {

    ADMIN = 'ADMIN',
    USER = 'USER',
    AUTHOR = 'AUTHOR'
}

export enum Status {

    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED'
}

export interface IUser extends Document{
    _id: mongoose.Types.ObjectId
    firstname: string
    lastname: string
    email: string
    password: string
    role: Role[]
    approved: Status
}

const userSchema = new Schema<IUser>({
    firstname: {type: String, required: true},
    lastname: {type: String, required: true},
    email: {type: String, unique: true, required: true, lowercase: true},
    password: {type: String, required: true},
    role: {type: [String], enum: Object.values(Role), default: [Role.USER]},
    approved: {type: String, enum: Object.values(Status),default: Status.PENDING}
})

export const User = mongoose.model<IUser>("User",userSchema);