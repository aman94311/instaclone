const express=require('express')
const authcontroller=require("../controller/auth.controller")

const authrouter=express.Router()


authrouter.post('/register',authcontroller.registercontroller)

authrouter.post('/login',authcontroller.logincontroller)


module.exports=authrouter