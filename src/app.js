const express = require('express')
const connectDB = require('./config/dataBase.js')
const {User} = require('./models/user.model.js')
const{validateRegister,validateLogin} = require('./utils/validation.js');
const bcrypt = require("bcrypt")

const app   = express();
connectDB();
app.use(express.json()) 
// sign up api
app.post("/register",async(req , res)=>{
    try {
        const userdata =  req.body;

        validateRegister(req);

      
        const {firstName,lastName,emailId,password} = userdata;
        const passwordHash = await bcrypt.hash(password,10);
        await User.create({firstName,lastName,emailId,password:passwordHash})

  
        return res.status(201).json({ // valid request something created 
            success:true,
            message:"user created ",
            data:User
        })
        
    } 
    catch (error) {
        return res.status(500).json({
            success:false,

            message:error.message
        })
        
    }
})
// login api
app.post("/login",async(req,res)=>{
    try {
        const userDetails = req.body;
        const{emailId,password} = userDetails;
        validateLogin(req)

        const user = await User.findOne({emailId});
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
        }
        const savedPassword = user.password;
        const doesItMatch = await bcrypt.compare(password,savedPassword);
        if(!doesItMatch){
            return res.status(401).json({
                success:false,
                message:"invalid credentials"
            })
        }
        return res.status(200).json({
            success:true,
            message:"logged in"
        })}
    catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    } })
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

app.patch("/users/:id",async(req,res)=>{
    try {
        const userId = req.params.id;
        const data = req.body;
        const allowedUpdates = ["age","password","gender","skills"];
    const shouldWeUpdate =     Object.keys(data).every( (k)=>{
        //object.keys(data) -> arrays of keys
        // .every means traversal on the array 

           return  allowedUpdates.includes(k)
        })
        if(shouldWeUpdate){
           const updated =  await User.findByIdAndUpdate(userId,data,{new:true,runValidators:true})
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
app.listen(3000 , ()=>{
    console.log("server is running on 6000")
});