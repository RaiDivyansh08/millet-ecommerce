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
//GET element by id 
router.get("/:id",async(req, res)=>{
    try{
        const product =await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({message: "Product not found"});
        }

        res.json(product);
    }catch(error){
        res.status(500).json({message: error.message});

    }

});
//PUT for euditing or updating existing data 

router.put("/:id",async(req,res)=>{
    try{
        const updatedProduct =await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new :true}
        );
        if(!updatedProduct){
            return res.status(404).json({message:"Product not found" });
        }

        res.json(updatedProduct);
        
    }catch(error){
        res.status(500).json({message : error.message});
    }
});
//DELETE
router.delete("/:id",async(req,res)=>{
    try{
        const deletedProduct =await Product.findByIdAndDelete(req.params.id);
        
        if(!deletedProduct){
            return res.status(404).json({message: "Product not found"});
        }
        res.json({message:"Product deleted Successfully"});
    }catch(error){
        res.sendStatus(500).json({message:error.message});
    }
});
//export

module.exports =router;