import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import 'dotenv/config';

/**
 * Interface to extend Express Request object with user data
 */
export interface AuthRequest extends Request {
    user?: Admin;
}

/**
 * Middleware to protect routes by verifying JWT tokens.
 * Supports token extraction from cookies (requires cookie-parser) 
 * or the Authorization: Bearer <token> header.
 */
export const protectRoute = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        let token: string | undefined;

        // 1. Try to get token from cookies
        if (req.cookies && req.cookies.jwt) {
            token = req.cookies.jwt;
        } 
        // 2. Fallback to Authorization header
        else if (req.headers.authorization?.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ 
                success: false, 
                message: 'Unauthorized: No token provided' 
            });
        }

        // 3. Verify token
        const secretKey = process.env.SECRET_KEY || 'your-secret-key'; // Fallback if env is missing
        const decoded = jwt.verify(token, secretKey) as { userId: string | number };

        if (!decoded || !decoded.userId) {
            return res.status(401).json({ 
                success: false, 
                message: 'Unauthorized: Invalid token' 
            });
        }

        // 4. Find the admin in the database
        const admin = await Admin.findByPk(decoded.userId);

        if (!admin) {
            return res.status(404).json({ 
                success: false, 
                message: 'Admin user not found' 
            });
        }

        // 5. Attach admin to the request and proceed
        req.user = admin;
        next();
    } catch (error: any) {
        console.error('Error in protectRoute middleware:', error.message);

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ 
                success: false, 
                message: 'Unauthorized: Invalid token' 
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                success: false, 
                message: 'Unauthorized: Token expired' 
            });
        }

        res.status(500).json({ 
            success: false, 
            message: 'Internal server error' 
        });
    }
};
