import express, { Application } from "express";
import authRouter from "./rotues/authRoutes";
import cors from "cors"
import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config();

const PORT = process.env.PORT || 5000;
const dbUrl = process.env.DATABASE_URL || 'mongodb://localhost:27017/expressjsdbthree';

const app: Application = express();

app.use(express.json());

app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET","POST","PUT","DELETE"],
}))

app.use('/api/v1/auth',authRouter);

mongoose
    .connect(dbUrl)
    .then(() => {
        console.log('Mongodb Database Connect Successfully!');
    })
    .catch(() => {
        console.log('Database Connect Failed!');
    })

app.listen(PORT,()=>{
    console.log("Node js application start at port 5000");
})