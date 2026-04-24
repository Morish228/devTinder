const mongoose = require("mongoose");
const validator = require('validator')


const userSchema =new  mongoose.Schema({
firstName: {
    type:String,
    required:[true,"Name required bitch"],
    trim:true
},
lastName:{
    type:String,
    trim:true
}
,emailId:{
    type:String,
    required:[true,"Email required"],
    email:["/.+ @ .+ /. .+ / ","enter a valid email"],
    validate(value){
        if(!validator.isEmail(value)){
            throw new Error("send proper email")
        }
    },
    
    trim:true,
    lowercase:true,

},
age:{
    type:Number,
    min:18,
},
password:{
    type:String,
    required:[true,"password is must"],
    minlength:8,
    

},
gender:{
    type:String,
    validate(value){
        if(!["male","female","other"].contains(value)){
            throw new Error("enter valid gender")
        }
    },
    enum:{
        values:["male","female","other"],
        message:"enter a valid gender"
    }
},
skills:{
    type:[String],
    default:["c language"]

}
},{
    timestamps:true
})
const User = mongoose.model("User",userSchema);
module.exports= {User}