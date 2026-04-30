const express = require("express")
const {User} = require("../models/user.model")
const authRouter = express.Router()
const{validateRegister,validateLogin} = require('../utils/validation')
const bcrypt = require("bcrypt")
const userAuth = require('../middleware/userAuth')
const jwt = require("jsonwebtoken")


authRouter.post("/register",async(req , res)=>{
    try {
        const userdata =  req.body;

        validateRegister(req);
     

      
        const {firstName,lastName,emailId,password,age,gender,avatarUrl,skills} = userdata;
        const passwordHash = await bcrypt.hash(password,10);
       const x =  await User({firstName,emailId,password:passwordHash,age,gender});
       if(skills) x.skills = skills;
       if(avatarUrl) x.avatarUrl = avatarUrl
       if(lastName) x.lastName= lastName
       x.save()

       console.log(x)

  
        return res.status(201).json({ // valid request something created 
            success:true,
            message:"user created ",
            data:x
        })
        
    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({
            success:false,

            message:error.message
        })
        
    }
})
authRouter.post("/login",async(req,res)=>{
  
    try {
        const userDetails = req.body;
        const{emailId,password} = userDetails;
        console.log(emailId);
        console.log(password)
        validateLogin(req)

        const user = await User.findOne({emailId});
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
        }
        
        const doesItMatch = await user.comparePassword(password)
        if(!doesItMatch){
    
            return res.status(401).json({
                success:false,
                message:"invalid credentials"
            })
        }
        const token = user.getJWT();
        
            
            res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",   // important
        });
        return res.status(200).json({
            success:true,
            message:"logged in",
            data:user
        })}
    catch (error) {
        console.log(error)
        return res.status(500).json({
        
            success:false,
            message:error.message
        })
    } })
authRouter.post('/logout',async(req,res)=>{
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0), // expire immediately
    }).status(200).json({
        success:true,
        message:"user logged out ",
        
    })
})
module.exports = authRouter