const mongoose = require("mongoose");
const { type } = require("node:os");

const userschema = new mongoose.Schema({
  id: {
        type:Number,
        
    },

    tittle: {
        type: String,
        
    },

    price: {
        type: Number,
        
    },
    image:{
        type:String
    }
})

module.exports = mongoose.model("User",userschema);