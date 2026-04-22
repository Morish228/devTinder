const express = require('express')
const connectDB = require('./config/dataBase.js')
const {User} = require('./models/user.model.js')
const app   = express();
connectDB();
// instance of express js application
// app is like a web server
app.use("/signup",async (req,res)=>{
    
     const user = new User({ // creating a new instance of the user model
        firstName:"Morish",
        lastName:"Narang",
        age:20,
        gender:"male"
    })
    await user.save();
    res.send("user signedup")
})


app.use("/user",(req,res,next)=>{
    console.log("entered in first ")
    res.send("hello")
    next()
})

app.use('/:userId',(req,res)=>{ // by default this is a get call 
    res.send("hello from root")
    console.log(req.params)
})
// app.use will match all the http methods 
// / ya /... {all these routes are handles by this route handler }
// now neeche vale functions will never be called beacuse of this 

// /test/...


app.use("/test",(req,res)=>{
    res.send("hello from server")
}) // this is  a req handler 
//  /test ya /test/... 
// all these routes are handled by this req handler 


app.listen(3000 , ()=>{
    console.log("server is running on 6000")
});