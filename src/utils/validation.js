const validator = require("validator");

const validateRegister = (req)=>{
    const body = req.body;
    const{firstName,lastName,emailId,password }= body;
    if(!firstName ){
        throw new Error("First name is required")
    }
    else if (!lastName){
        throw new Error("last name is required")


    }
    else if(!validator.isEmail(emailId)){
        throw new Error("not a valid email")

    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("password is not strong enough")
    }
}
const validateLogin  = (req)=>{
    const emailId = req.body.emailId;
    const isItValid = validator.isEmail(emailId)
    if(!isItValid){
        throw new Error("enter a valid email")
    }
}
module.exports = {validateRegister, validateLogin}