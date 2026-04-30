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
        const sender = await User.findById(senderId)
        const reciever = await User.findById(targetUserId);
        console.log(sender.firstName +"-==========>"+reciever.firstName)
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
        if(senderId.toString() === targetUserId){
            console.log("entered")
            return res.status(401).json({
                success:false,
                message:"cant send a request to urself"
            })
        } 
       const connectionFound =     await RequestModel.findOne({
            $or:[
                {
                    senderId:senderId,receiverId: targetUserId

                },{
                    senderId:targetUserId, receiverId:senderId
                }
            ]
        })
        if(connectionFound){
            console.log(connectionFound)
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
        console.log(error)
        return res.status(501).json({
            
            message:error.message
        })
    }
})
requestRouter.post("/review/:status/:requestID",userAuth,async(req,res)=>{
   try {
      // status -> valid
        
            const user = req.user // B (logged in )
            console.log(user) // ye accept reject krega
            const statusReceived = req.params.status;
            const requestId = req.params.requestID;
            console.log(statusReceived)
            const allowedStatus = ["accepted","rejected"];
            if(! allowedStatus.includes(statusReceived) ){
               return res.status(401).json({success:false,message:"send me a valid status "})
            }
            const requestDocument = await RequestModel.findOne({_id:requestId,receiverId:user._id,status:"like"});
            console.log(requestDocument)
            if(!requestDocument){return res.status(401).json({success:false,message:"this is not a valid requestId"})}
  
         
                requestDocument.status = statusReceived;
                requestDocument.save();
                return res.status(201).json({
                    success:true,
                    message:"status updated successfully"
                })
            
        

   } catch (error) {
    console.log(error)
          return   res.status(500).json({
                success:false,
                message:error.message
            })
    
   }


})


module.exports = requestRouter


// {
//   _id: new ObjectId('69edbfe887ace7856e7cc999'),
//   senderId: new ObjectId('69edbdea2b977a2854fe6a5a'),
//   receiverId: new ObjectId('69edbd322b977a2854fe6a54'),
//   status: 'accepted',
//   createdAt: 2026-04-26T07:34:00.297Z,
//   updatedAt: 2026-04-26T09:31:50.903Z,
//   __v: 0
// }
