const usermodel = require('../models/user.model')
const crypto=require('crypto')
const jwt=require("jsonwebtoken")

async function registercontroller(req,res){
    const{email,username,password,bio,profilepic} =req.body

    // const isuserexistbyemail=await usermodel.findOne({email})

    // if(isuserexistbyemail){
    //     return res.status(409).json({
    //         message:"user already exist by this email"
    //     })
    // }
    // const isuserexistbyusername=await usermodel.findOne({username})
    
    // if(isuserexistbyusername){
    //     return res.status(409).json({
    //         message:"user already exist by this username"
    //     })
    // }/

    const isuserexist=await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isuserexist){
        return res.status(409).json({
            message:"user already exist" +(isuserexist.email == email ? "email already exist" : "username already exist")
        })
    }
    const hash=crypto.createHash('sha256').update(password).digest('hex')

    const user=await usermodel.create({
        username,
        email,
        bio,
        profilepic,
        password:hash
    })
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET,{expiresIn:"1d"})

    res.cookie("token",token)

    res.status(201).json({
        message:"USER REGISTERED SUCCESSFULLY",
        user:{
            email:user.email,
            username:user.username,
            bio:user.bio,
            profilepic:user.profilepic
        }
    })
}

async function logincontroller(req,res){
    const{username,email,password}=req.body

    const user=await usermodel.findOne({
        $or:[
            {
                username:username
            },
            {
                email:email
            }
        ]
    })
    if(!user){
       return res.status(404).json({
        message:"user not found"
       })
    }
    const hash=crypto.createHash('sha256').update(password).digest('hex')

    const ispasswordvalid=hash==user.password

    if(!ispasswordvalid){
        return res.status(401).json({
            message:"password is invalid"
        })
    }
    
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET,{expiresIn:"1d"})

    res.cookie("token",token)

    res.status(200).json({
        message:"USER LOGGEDIN SUCCESSFULLY",
        user:{
            email:user.email,
            username:user.username,
            bio:user.bio,
            profilepic:user.profilepic
        }
    })
}

module.exports={
    registercontroller,
    logincontroller
}