const mongoose = require("mongoose")


const connectDb = ()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/Node_exam").then(console.log("Database connected"))
}

module.exports = connectDb