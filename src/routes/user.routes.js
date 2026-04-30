const express = require('express')
const userRouter = express.Router();
const userAuth = require("../middleware/userAuth")
const requestModel = require("../models/request.model");
const { User } = require('../models/user.model');
userRouter.get("/user/requests/recieved",userAuth,async(req,res)=>{
    try {
        const user  = req.user;

      const model =   await requestModel.find({
            receiverId:user._id,
            status:"like",

        }).populate("senderId",["firstName","lastName","age","gender","skills","avatarUrl"])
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
                        
                }).populate("receiverId",["firstName","lastName","age","skills","gender","avatarUrl"]).populate("senderId",["firstName","lastName","age","skills","gender","avatarUrl"])

                const ans = doc.map( (item)=>{
                    if(item.senderId._id.toString() === user._id.toString()){
                        return item.receiverId;
                    }
                    else return item.senderId
                })
                console.log(ans)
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

userRouter.get("/feed",userAuth,async(req,res)=>{
    try {
        console.log("hit")
        const allusers = await User.find({})
        // array of allusers in the db 
        // now i have to exclude myself from the arrqaay
   const limit =      req.query.limit || 10
     const page =    req.query.page||1
   let skip =   (page-1) * limit
   if(skip>1000) skip = 10
    
        const user = req.user;
        const bannedFromFeed = new Set()
        // all request related to user 
        
        const allrequests = await requestModel.find({$or:[{senderId:user._id},{receiverId:user._id}]});
        bannedFromFeed.add(user._id.toString())
        allrequests.forEach(
           (item)=>{
            if(item.senderId.toString()== user._id.toString()){bannedFromFeed.add(item.receiverId.toString())}
            
           else  if(item.receiverId.toString()== user._id.toString()){bannedFromFeed.add(item.senderId.toString())}
           }
        )

    
       const feed =  await User.find({
        _id:{$nin:Array.from(bannedFromFeed)}
       }).skip(skip).limit(limit)
      const newfeed = feed.map((item)=>{
            return{
                firstName:item.firstName,
                lastName:item.lastName,
                age:item.age,
                skills:item.skills,
                _id:item._id
            }
        })
        console.log(newfeed)
        res.status(200).json({
            success:true,
            data:newfeed
        })
        
    } catch (error) {
        return res.status(500);
        
    }
})
userRouter.post("/bruteforce",userAuth,async(req,res)=>{
   
    const {senderId,status} = req.body;
    const newreq = await requestModel.create({senderId,receiverId:req.user._id,status})
    newreq.save();
  return res.status(200).json({success:true,
    data:newreq})
})
module.exports = userRouter
// yha ki api bnate bnate  g ft gy
