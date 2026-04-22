const express = require('express')
const app   = express();
// instance of express js application
// app is like a web server


app.use("/test",(req,res)=>{
    res.send("hello from server")
}) // this is  a req handler 


app.listen(3000 , ()=>{
    console.log("server is running on 6000")
});