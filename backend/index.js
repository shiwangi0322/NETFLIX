//step-1
// const express = require("express");


import express from "express";
import dotenv from "dotenv";
import databaseConnection from "./utils/database.js";
import cookieParser from "cookie-parser";
import userRoute from "./routes/userRoute.js";
import cors from "cors";



dotenv.config({
    path:"./.env"
})
databaseConnection();

const app = express();



// Middlewares
const corsOptions = {
    origin: "http://localhost:3000",
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/api/v1/user", userRoute);


app.get("/" , (req,res)=>{
    res.status(200).json({
        message:"hello i am coming from backend",
        success:true
    })
}
)

// const PORT = 8080;

//ALL API'S

app.use("/api/v1/user", userRoute);
//http://localhost:5000/api/v1/user/register



app.listen(process.env.PORT,()=> {
    console.log(`Server listen at port ${process.env.PORT}`);
});