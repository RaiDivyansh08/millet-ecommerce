const express = require("express");
const router =express.Router();
const Product =require("../models/Product");


//POST Route 
router.post("/",async(req,res)=>{
    try{
         const newProduct =new Product(req.body);
         const savedProduct =await newProduct.save();
         res.status(201).json(savedProduct);
    }catch(error){
        res.status(500).json({message : error.message });

    }
});
//GET Route 
router.get("/",async(req,res)=>{
    try{
         const products =await Product.find();
        res.json(products);
        
    }catch(error){
        res.status(500).json({message : error.message });
        
    }
});

//export

module.exports =router;