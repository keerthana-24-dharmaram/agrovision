const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes")   // 👈 ADD THIS LINE

const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/auth", authRoutes)   // 👈 ADD THIS LINE

mongoose.connect("mongodb://127.0.0.1:27017/agrovision")

.then(()=>{
 console.log("MongoDB Connected")
})

.catch(err=>{
 console.log(err)
})

app.get("/",(req,res)=>{
 res.send("AgroVision API Running")
})

const PORT = 5000

app.listen(PORT,()=>{
 console.log("Server running on port 5000")
})