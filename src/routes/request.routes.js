const express = require("express")
const {User} = require('../models/user.model')
const RequestModel = require('../models/request.model')
const requestRouter = express.Router()
const userAuth = require("../middleware/userAuth")

// post -> /request/send/interested/:userId
// post -> /request/send/ignored/:userId
// post -> /request/review/accepted/:requestid
// post -> /request/review/rejeced/:requestid 
requestRouter.post("/send/:status/:targetId",userAuth,async(req,res)=>{
    try {
        
        const status = req.params.status
        const targetUserId = req.params.targetId;
        const senderId = req.user._id;
        const allowedStatus = ["like","ignore"]
        if(!allowedStatus.includes(status)){
            return res.status(400).json({
                success:false,
                message:"enter a valid status "
            })
        }
       const targetUser =  await User.findOne({_id:targetUserId});
       if(!targetUser){ return res.status(400).json({
        success:false,
        message:"no such user exist "
       })}
        // if(senderId.toString() === targetUserId){
        //     console.log("entered")
        //     return res.status(401).json({
        //         success:false,
        //         message:"cant send a request to urself"
        //     })
        // } betterway in schema for this fn 
       const connectionFound =     await RequestModel.findOne({
            $or:[
                {
                    senderId,receiverId: targetUserId

                },{
                    senderId:targetUserId, receiverId:senderId
                }
            ]
        })
        if(connectionFound){
            return res.status(400).json({
                success:false,
                message:"there is already a pending connection "
            })
        }
     
       const requestDetails =  await RequestModel({senderId,receiverId:targetUserId,status}).save()
       res.status(201).json({
        success:true,
        data:requestDetails,
        message:"sent the request"
       })


        
    } catch (error) {
        return res.status(501).json({
            message:error.message
        })
    }
})



module.exports = requestRouter