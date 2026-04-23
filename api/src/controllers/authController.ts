import type { Request, Response } from 'express';
import {generateToken} from "../utils/JWT.js"
import {Admin} from "../models/Admin.js"
import bcrypt from 'bcryptjs'




export const login = async(req:Request, res:Response)=>{

    try {
        const {email , password} =req.body
        if(!email||!password) return res.status(500).json({message:"both fileds are needed "})

        const find_user = await Admin.findOne({ where: { email } });
        if (!find_user) return res.status(404).json({ message: "user not found" });

        const check_password = await bcrypt.compare(password, find_user.password);
        if (!check_password) return res.status(401).json({ message: "check your email or password" });

        const token = generateToken(find_user.id, res);
        return res.status(200).json({ message: "user logged in successfully", user: { id: find_user.id, name: find_user.name, email: find_user.email } });
        
    } catch (error) {
         console.error("logIn Error:",error)
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }

}

export const signIn =async(req:Request , res:Response)=>{
    try {
       const {name , email, password} = req.body
       if (!name || !email || !password) return res.status(400).json({message:"all fileds needed"})

        const find_user = await Admin.findOne({where:{email}})
        if(find_user) return res.status(400).json ({message :"user allready present"})

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = await Admin.create({
            name,
            email,
            password: hashedPassword
        })
        const token = generateToken(newAdmin.id, res);
        return res.status(201).json({ message: "user created successfully", user: { id: newAdmin.id, name: newAdmin.name, email: newAdmin.email } });

        
    } catch (error) {
        console.error("SignIn Error:",error)
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export const logout = async (req: Request, res: Response) => {
    try {
        // Explicitly clear the cookie by setting an expired date
        res.cookie("jwt", "", {
            httpOnly: true,
            expires: new Date(0),
            path: "/",
            sameSite: 'lax', // Matches standard session cookies
            secure: process.env.NODE_ENV === 'production'
        });
        return res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        console.error("Logout Error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

