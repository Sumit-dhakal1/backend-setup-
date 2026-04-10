import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connectionInstance = await mongoose.connect 
        ('${process.env.MONNGO_DB_URI}')
        console.log(mongooseDB conneted
        ${connectionInstance.connect})
    }catch(error) {
        
        }

}