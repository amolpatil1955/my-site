import express from "express";
import {User_register , login , getuser}  from "../controller/user.js";

const router=express.Router()


// Register User

router.post("/register",User_register)
router.post("/login",login)
router.post("/getuser",getuser)



export default router;