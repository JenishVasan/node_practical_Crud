const express = require("express")
const {home,userEntries ,deleteData ,update} = require("../controller/controller")
 
const upload = require("../utils/upload")
const route = express.Router()


route.get('/', home)

route.post("/userEntries" ,upload.single('avatar') , userEntries)
route.put("/updateData" , update)
route.delete("/deleteData" , deleteData)

module.exports = route  