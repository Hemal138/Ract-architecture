const { mongoose } = require("mongoose")

const authSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true,
        select: false   
    }
})

const authModel = mongoose.model("user", authSchema);

module.exports = authModel