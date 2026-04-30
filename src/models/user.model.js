const mongoose = require("mongoose");
const validator = require('validator')
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")    

const userSchema =new  mongoose.Schema({
firstName: {
    type:String,
    required:[true,"Name required bitch"],
    trim:true
},
avatarUrl:{
    type:String,
    default :"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAPFBMVEX////a2tqysrLY2Njc3Nyvr6/s7Oyzs7Pp6en19fXh4eG7u7v8/PzT09Pt7e26urrCwsLKysrPz8/BwcFz5YAwAAAFlElEQVR4nO2d65KiQAxGBzotNxGR93/XBdRxVC5fVDrt1nd+bW3VTnEm6fQtsD8/hBBCCCGEEEIIIYQQQgghhBBCCCGEEEIIIYQQQsh/yL445HlZSk8iUpZ5fij21g/1MYq8FOdc8oBzUuaF9cO9zX5X9m69nTwKykWz3H1xLPc7eYrcBE6+VLIoEb2LZPl96XqAwvc3kAfrR1ZxSHR+o2Oys35smMNTWUH5jjgWL/sNuRr/eNzn+vy8I7c2WKFQFphHJPYwvhvAERdvGPdvBvBXUSJdARQf0TsTZaYeplafr9GPxggVd5/J0Csuuun/IzXmTjGyevNxwdgUNxCMS/HDY/CMRDQWiy0EB1wkK/HNBJNIJo39Zn4DMaxuPjTLzyDWemMZ3dLRvqBuOAgvitZDcdscHTDO03xzQeNd/+Y5OmCap9vn6IBhnn5yz7uA4dJGGUK5ofyHVoK6BbdI3R67pqmqY1vrJM2CqNI7Van36Zn+D9VJ5WgjeIBDKEmbjXZZ+ovPWtzRKIjg80kiberTZwZH+HdkIYjOhZI0U36jY4OuaU3mxBIUrOf8RmpQsQwvuMdCKKdFwdSfEEVJXPiN4s4BjyZrgrCiwZkNlF0rKXpWxBI1eK2BklSSVb8BRDB8mu6g33sFGVZIEIOnKVJJ1wfhJU+hoRi6mkJJmq3bjWRQEMMKItO9tFgI+yAii5vAkz5yegGHME0bJIhhTzOAYYjMFL9BrAHDsAMReCA5woJpekSCGFIQOclXJClWa4LOiNC+Ak/SPk2BTUbQUgNsftHJ8GIITIlBt8FAKcXnitEQmS9CFlPE8KgxhEpNSENkstCU0tQjhiGnCxvDkBso5HFUhlCWRmeoqjSxGa4/zRa1NLIYJoplKbgwjcxQRGUIHUfFZZhIozCEtk/RGSoGIjQMgxpC591OYQgdL0dnCJ60DWCnbSHXNFgLBlxNoUoa3co7UdQaqM6ENTxglxbgSMRGYdj9IXZ3KFg5xQpp4D0+erUms5ej+hwN3IkJX0+vH0dl6I8Ke/sEXgAn4lYUfQb3O4Q9L8U79ly2lKgKwcCvmOIteyLVvKKvFB0ngZsVFO1QcxU1G6oo3jYU+ooUHYijYjIZRl8hs+rtp4QV1Pa01Z2/l/S+QxtNLoRuiwJnxJujO1WZv5J2p0TZoBi+3UTbPDv0XLq67TnVTt+AadD39dK7Ti91l44Y9NNo0/RNDHqiVNX0XcSiry1Mn/4Vm379MI36Z2w6vfEe4bexavQOJmjV5/1SEC+ThTLDzV6XVTzneR50rq5r5xLtrGgliB1IjXbudKyycTk6LtrSrDq2DvW0fB1Y1tOtt2sr7583F/3fVaPl+m/ITnBtTuwfvz5mE3Y3y+xYrznavmO5eJoh0jYLelfLZmUfbPye7PyzycyLJBOOi6/PWL/rPJunsN/omM46mr8HPPNJDKkXj9im4jjd92X/Lvdknop0Or/RsZOJ0myxp3jkuRNTHcBrGCdObmL4psLTUNT1mdw5Pt7R2A/CM8XdZxVeydBfxe6u4MQi+HBm0/hU0x38wN/39eL5Ps2fgordpy1F8XbXFkMZvXFVfFfwj2JcgmdFWbyFgRWHxgyJTvA8FpV9wXOKQ59iTGPwSr9ZVDWvLyi2Ek8V/UuhaIJaIkt9HaVgr/iBUTjgm0gFez6Spr621lhi99KK9M4vi7DG3PFmGH1rLbDO4Y1J31eRfGVvhVKxu7/zS2PYDWIk3nvd8rufInwcm0GUZOkQcSp+md3B9qvkj+0XC3q+i24VClE44Li012viXKNhFMnkif7Nzndxftlawz6vu+xyIXMVO9/QZJ3Lv6q4LFHsyro9Vk020Axf+/of/hcdQgghhBBCCCGEEEIIIYQQQgghhBBCCCGEEEIIIWSCfxQmT8w7TC4IAAAAAElFTkSuQmCC"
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
    required:[true,"age daal bhen ke lode"]
},
password:{
    type:String,
    required:[true,"password is must"],
    minlength:8,
    

},
gender:{
    type:String,
     required:true,
    enum:{
        values:["male","female","other"],
        message:"enter a valid gender"
    }
},
skills:{
    type:[String],
    default:["c language"]

},
sentReq:{
    type:[String],
    
}
},{
    timestamps:true
})
userSchema.methods.getJWT =  function (){
    // user = this 
    const token =   jwt.sign({userId:this._id},"key")

    return token;
}
userSchema.methods.comparePassword = async function (password){
   return  await bcrypt.compare(password,this.password);
}
const User = mongoose.model("User",userSchema);
module.exports= {User}