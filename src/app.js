const express = require('express')
const connectDB = require('./config/dataBase.js')
const cookieParser = require("cookie-parser")
const authRouter = require('./routes/auth.routes.js')
const profileRouter = require('./routes/profile.routes.js')
const requestRouter = require('./routes/request.routes.js')
const userRouter = require('./routes/user.routes.js')
const dns = require('dns');
const cors = require("cors")
dns.setDefaultResultOrder('ipv4first');

const app   = express();
connectDB();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(express.json()) 
app.use(cookieParser());


app.use('/',authRouter)
app.use('/',profileRouter)
app.use('/',requestRouter)
app.use('/',userRouter)
app.get("/users",async(req , res)=>{
    try {
        const users = await User.find({});
         if (users.length === 0) {
        return res.status(200).json({
            success: true,
            message: "No users found",
            data: []
        });
        }
        return res.status(200).json(
            {
                success:true,
                data:users
            }
        )
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
})
// get user by userID
app.get("/getuser/:userId",async(req,res)=>{
    try {
        const userId = req.params.userId;
        console.log(typeof(userId))
        console.log(userId)

     const targetUser =    await User.findById(userId)
     if(!targetUser) {
        return res.status (404).send({
            success:false,
            message:"no such user exist"
        })
     }
     return res.status(200).send({
        success:true,
        message:"user found",
        data:targetUser
     })
        
    } catch (error) {
        return res.status(500).send({
            success:false,
            message:error.message
        })
        
    }
})
// update the user 


app.listen(3000 , ()=>{
    console.log("server is running on 6000")
});