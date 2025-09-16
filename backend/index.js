import express from "express";
import dotenv from "dotenv"
import userRoute from "./routes/user.js"
import mongo_conn from './database/db.js'
import cors from "cors";
const app=express()
dotenv.config()
mongo_conn()
const PORT=3000


app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors()); // React runs on 3000




app.get("/",(req,res)=>{
    res.send("hello moto")
})

app.use("/api/user",userRoute)



app.listen(PORT,()=>{
   console.log("server running..",PORT); 
})