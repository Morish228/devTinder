const mongoose = require("mongoose")

const requestSchema = new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        required:true

    }
    ,
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    
        
        required:true
    }
    ,
    status:{
        type:String,
        enum:{
            values:["accepted","rejected","like","ignore"],
            message:`{value} is an invalid input`
        }

    }
},{
    timestamps:true
})
// requestSchema.pre("save",function(next){
//     const requestModel = this;
//     if(requestModel.senderId.toString()=== requestModel.receiverId.toString()){
//         throw new Error("bitch wtf ")
//     }
//     next();
// })
const RequestModel  = mongoose.model("RequestModel",requestSchema)
module.exports = RequestModel