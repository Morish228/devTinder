const express = require('express')
const userRouter = express.Router();
const userAuth = require("../middleware/userAuth")
const requestModel = require("../models/request.model")
userRouter.get("/user/requests/recieved",userAuth,async(req,res)=>{
    try {
        const user  = req.user;

      const model =   await requestModel.find({
            receiverId:user._id,
            status:"like",

        }).populate("senderId",["firstName","lastName"])
        return res.status(200).json({
            success:true,
            data:model
        })



    } catch (error) {
        return res.status(500).json({success:false,message:error.message})
    }
})
userRouter.get("/user/connections",userAuth,async(req,res)=>{
            try {
                            const user = req.user
                // this user was the sender 
                // Mistake -> this user could be the reciever also 
                // for this user i have to find all people who have accepted his request 
            const doc =  await requestModel.find({
                        
                        status:"accepted",
                        $or:[
                            {senderId:user._id},{receiverId:user._id}]
                        
                }).populate("receiverId",["firstName","lastName"]).populate("senderId",["firstName","lastName"])

                const ans = doc.map( (item)=>{
                    if(item.senderId._id.toString() === user._id.toString()){
                        return item.receiverId.firstName;
                    }
                    else return item.senderId.firstName
                })
                return res.status(200).json({
                    success:true,
                    data:ans
                })
            } catch (error) {
                return res.status(500).json({
                    success:false,
                    message:error.message
                })
            }

})

module.exports = userRouter
// yha ki api bnate bnate  g ft gy
