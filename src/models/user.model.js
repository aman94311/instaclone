const mongoose=require("mongoose");
const userschema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"username already exists"],
        required:[true,"username is required"]
    },
    email:{
        type:String,
        unique:[true,"email already exists"],
        required:[true,"email is required"]
    },
    password:{
        type:String,
        required:[true,"password is required"]
    },
    bio:String,
    profilepic:{
        type:String,
        default:"https://ik.imagekit.io/y4bqd7spon/default-image.jpg?updatedAt=1773116309715"
    }


})
const usermodel=mongoose.model("models",userschema)
module.exports=usermodel