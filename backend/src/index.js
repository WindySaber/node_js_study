import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
    path: "./.env"
})

const startServer = async () => {
    try {
        console.log("MONGODB_URL:", process.env.MONGODB_URL);
        await connectDB();


        app.on("error",(error) => {
            console.log("ERROR",error);
            throw error;
        })

        app.listen(process.env.POST || 8000, () => {
            console.log(`Server is running on port : ${process.env.PORT}`);
        })

    } catch(error) {
        console.log("MongoDB connection failed!!",error);
    }
}

startServer();