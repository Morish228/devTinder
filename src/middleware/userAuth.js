const jwt = require("jsonwebtoken");
const {User} = require('../models/user.model')

const userAuth = async(req,res, next)=>{
    try {
      console.log (await User.findById("69edbd492b977a2854fe6a55").firstName)
       const cookies =  req.cookies;
       const token = cookies.token;
       
       if(!token){
        return res.status(401).json({
            success:false,
            message:" You cant do this  "
        })
       }
        
       const decoded =  jwt.verify(token,"key")
       req.params.userId = decoded.userId
      const user =  await User.findById(decoded.userId)

      if(!user){
        return res.status(401).json({
            success:false,
            message:"invalid token"
        })
      }
      req.user = user;
       
      next();
      
       

    } catch (error) {
        return res.status(400).json({
            success:false,
            message:error.message

        })
    }
}
module.exports = userAuth;