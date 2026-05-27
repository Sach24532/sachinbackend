const express=require('express')
const app=express()
require('dotenv').config()
app.get("/",(req,res)=>{
res.send("hello bro")
})
app.get("/home",(req,res)=>{
res.send("kya ho rha hai ")
})

app.listen(process.env.PORT,()=>{
    console.log(`your port is running on ${process.env.PORT}`)
})