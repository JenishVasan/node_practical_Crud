const mongoose = require("mongoose")

const EntriesSchema = mongoose.Schema({
    name :{
        type : String,
        required: true,
    },
    email :{
        type : String ,
        required : true ,
        unique :  true
         
    },
    phoneNo :{
        type : String ,
        required : true ,
        unique : true
    },
    status :{
        type : Boolean,
        default : false  
    },
    created_date : {
        type : String,
        required: true
    } ,
    updated_date : {
        type :String,
    },
    image : {
        type : String,
        required :true 
    }
})

const Entries  = new mongoose.model("Entries" , EntriesSchema)

module.exports = Entries
