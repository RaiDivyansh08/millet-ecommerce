const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,

    },
    price:{
        type:Number,
        required:true,
        min:0

    },
    category:{
        type:String,
        required:true,
        enum: ["millet","grain","natural","cookies","snacks","flour","other"]

    },
    description:{
        type:String,
        required:true,

    },
    flavor:{
        type:String,
        
    },
    ingredients:{
        type:String,
        
    },
    nutrients:{
        type:String,
    },
    baseType:{
        type:String,
        enum:["ghee","butter","oil_free","vegetable_oil"]
    },
    stockStatus:{
        type:String,
        required:true,
        enum :["available","out_of_stock"]
    },
    weight:{
        type:Number,
        min :0
        
    },
    unit:{
        type:String,
        enum:["kg","g","l","ml"]
    },
    image:{
        type:String,
        // required:true
    },
    show:{
        type:Boolean,
        default:true
    }
    
})
module.exports = mongoose.model("Product", productSchema);

