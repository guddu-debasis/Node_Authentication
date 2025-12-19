import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from "./routes/authRoutes.js";

dotenv.config();
connectDB();


const app = express();
app.use(express.json());



app.listen(process.env.PORT, () => {
  console.log('Server is running on port 5000');
});