const mongoose = require("mongoose")

const databaseConnect = () => {
    mongoose.connect(process.env.DATABASE_URI)
    .then(()=>{
        console.log("database successfully runnning.");
        
    })
}

module.exports = databaseConnect