import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import empRoutes from './src/router/router.employ.js';
import authRoutes from './src/router/authroutes.js'
import { connectDB } from './src/config/db.js';
import type { Application } from 'express';
import 'dotenv/config';

const app: Application = express();
const PORT: number = Number(process.env.PORT) || 5000;

connectDB();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/auth',authRoutes)
app.use('/Emp', empRoutes);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});