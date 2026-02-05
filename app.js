import express from "express"
import dotenv from "dotenv";
import { connectDb } from "./config/db";
dotenv.config();
const app=express()
app.use(express.json());
connectDb();
const PORT=process.env.PORT||500;
app.listen(PORT,()=>console.log("server runing on port"+PORT)
);