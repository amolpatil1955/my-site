import mongoose from "mongoose";




const mongo_connect=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDB connected");
    } catch (error) {
        console.log("MongoDB connection error:",error.message);
    }
}

export default mongo_connect