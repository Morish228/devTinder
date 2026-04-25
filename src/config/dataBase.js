const mongoose = require('mongoose');
const connectDB = async()=>{
    try {
    await mongoose.connect("mongodb+srv://MorishNarang:Jatt123@firstcluster.dh9by5e.mongodb.net/DevTinderdb?appName=FirstCluster").then(
        ()=>{
             console.log("db connection successful")
        }
       
    )
       // it connect us to the cluster 
        
    } catch (error) {
        console.error(error.message)
    }
}
module.exports = connectDB