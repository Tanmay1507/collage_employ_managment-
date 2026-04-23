import jwt from 'jsonwebtoken'
import 'dotenv/config'
import type { Response } from 'express'

export const generateToken =(userId:string|number,res:Response): string=>{
    const token =jwt.sign ({userId}, process.env.SECRET_KEY,{
        expiresIn: "7d"
    })
    res.cookie ("jwt",token ,{
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true,
         path: "/",
         sameSite: 'lax',
         secure: process.env.NODE_ENV === 'production'
    })
    return token
}