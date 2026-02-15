const express= require("express");
const mongoose= require("mongoose");
const cors= require("cors");
require("dotenv").config();

const app=express();

//middleware
app.use(cors());
app.use(express.json());

//test route
app.get("/",(req,res)=>{
    res.send("API is running");
})


// start server
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});