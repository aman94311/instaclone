const mongoose=require("mongoose");

async function connecttodatabase(){
    await mongoose.connect(process.env.MONGO_URI)

    console.log("connected to database")
}
module.exports=connecttodatabase;