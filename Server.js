const express = require('express');
const app = express();
const User = require("./backend/models/User")

const mongoose = require('mongoose');
app.use(express.json());
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

mongoose.connect(
    "mongodb+srv://adurtirohini24_db_user:aitam@cluster0.but0ky9.mongodb.net/test?retryWrites=true&w=majority"
)
.then(() => {
    console.log("DB connected");
})
  



app.post("/student/add",async(req,res)=>{
    try{
        const user = new User(req.body);
        await user.save();
        res.send(user);
    }catch(err){
        console.log(err)

    }
})


app.listen(4000, () => {
    console.log("Server started");
});