const express = require("express")
const router = require('./routes/routes')
const app = express()

const connectDb = require("./db/db")

app.set("view engine" , "ejs")
connectDb()
app.use(express.static("upload.js"))

app.use("/" ,router )

app.listen(3000 , ()=>{
    console.log("server running on port 3000")
})