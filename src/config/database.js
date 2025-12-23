import mongoose from "mongoose";
export const connectDB= async()=>{
    try{
        //connecting to the DB devTinder
        await mongoose.connect("mongodb+srv://bansalishani:17HbDdM4EfldWqhm@namastenodejs.9haaq.mongodb.net/devTinder");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};
