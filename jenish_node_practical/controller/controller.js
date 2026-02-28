const Entries = require("../models/entriesModel")
 
const home = async (req,res)=>{
    const entryData = await Entries.find()
    console.log(entryData)
    res.render("home" , entryData)
}
const userEntries = async (req,res)=>{
    
    const {name ,phoneNo , email } = req.body
    const image = req.file.filename

    if(!name || !phoneNo || !email || !image){
        console.log(req.body)
        console.log("form data missing")
        return res.redirect("/")
    }
    const created_date = new Date().toString()

    const data = new Entries({name , phoneNo , email , image ,created_date  })
    await data.save()
    console.log("entry add in database")

    res.redirect("/")
}

const update =async (req,res)=>{
    const {id , name , email , image ,phoneNo } = req.body
    await Entries.findByIdAndUpdate(id ,{name, email , phoneNo , image , "updated_date" : new Date()})
    console.log("data update success")
    res.redirect("/")
}

const deleteData =async (req,res)=>{
    const id = req.body.id
      await Entries.findByIdAndUpdate(id , {"status" : "true"})
        console.log("data deleted")
        req.redirect("/")
}

module.exports = {home,userEntries, update ,deleteData}