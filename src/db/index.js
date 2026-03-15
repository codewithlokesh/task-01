import mongoose from "mongoose";

export const dbConnect = async () => {
    const url = "mongodb+srv://lokeshingle2020_the_connect:eVpa3iTjarV39hRS@cluster0.ljqehxh.mongodb.net/test_db"
    try{
        const connectInstance = await mongoose.connect(url)
        console.log("MongoDB Connected Successfully 🚀")
        console.log("DB !!", connectInstance.connection.host)
    }catch(err){
        console.log("Something is wrong while connecting mongoose.", err)
        process.exit(1)
    }
}

export default dbConnect;