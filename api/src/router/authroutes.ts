import { Router } from "express";
import { login, signIn, logout } from "../controllers/authController.js";


const router :Router =Router()

router.post("/login", login)
router.post("/signup", signIn)
router.post("/logout", logout)

export default router