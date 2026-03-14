require('dotenv').config()
const app=require("./src/app")
const connecttodatabase=require("./src/config/database")

connecttodatabase();

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})