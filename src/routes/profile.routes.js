const express = require("express")
const {User} = require("../models/user.model")
const profileRouter = express.Router();
const userAuth = require('../middleware/userAuth')
profileRouter.get("/profile",userAuth,async(req,res)=>{
    try {
        
     
      const user =   req.user;
       return res.status(201).json({
            data:user
        })
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success:false,
            message:error.message
    })
}})
profileRouter.patch("/profile",userAuth,async(req,res)=>{

    
    try {
        console.log("abhi aya")
        const userId = req.params.userId;
        const data = req.body;
        const allowedUpdates = ["age","password","gender","skills","firstName","avatarUrl"];
    const shouldWeUpdate =     Object.keys(data).every( (k)=>{
        //object.keys(data) -> arrays of keys
        // .every means traversal on the array 

           return  allowedUpdates.includes(k)
        })
        if(shouldWeUpdate){
           const updated =  await User.findByIdAndUpdate(userId,data,{returnDocument:"after",runValidators:true})
           if(!updated) return res.status(404).send({success:false,message:"no such user exist "})
            return res.status(200).send({
                success:true,
                message:"user Updated",
                data: updated
            })
            
        }
        else{
             return res.status(400).json({
        success: false,
        message: "Invalid update fields"
      });
        }
    } catch (error) {
        return res.status(500).send({
            success:false,
            message:error.message
            
        })
        
    }
})
profileRouter.delete("/profile",userAuth,async(req,res)=>{ 
    try {
        const user = req.user;
       const deletedUser =  await User.findByIdAndDelete(user._id);
       if(deletedUser==null) return res.status(404).json({success:false,message:"user not found "})
        return res.status(200).json({success:true,message:"deleted successfully"})

        
    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
})
module.exports = profileRouter