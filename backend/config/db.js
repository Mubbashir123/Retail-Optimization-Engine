const mongoose= require("mongoose");
require("dotenv").config();

const connectDB= async()=>
{
    try
    {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo DB connected successfully");

    }
    catch
    {
        console.log("not connected");
    }
}

module.exports=connectDB;