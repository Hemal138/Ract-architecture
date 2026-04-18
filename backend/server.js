require("dotenv").config()
const app = require("./src/app")
const databaseConnect = require("./src/config/database.config")

databaseConnect()

app.listen(3000,()=>{
    console.log("server runing on 3000 port");
    
})