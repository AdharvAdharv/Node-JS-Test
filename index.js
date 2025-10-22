import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { BlogRoutes } from './Routes/route.js';


const app = express();
dotenv.config();

app.use('/',BlogRoutes)

app.use(express.json());

app.listen(process.env.PORT, function () {
    console.log(`Server is listening at ${process.env.PORT}`);
  });
  
  mongoose
    .connect("mongodb://localhost:27017/Blog App")
    .then(() => {
      console.log("MongoDB connected successfully");
  
     
    })
  
    .catch((error) => {
      console.error("MondoDB connection failed :", error);
    });