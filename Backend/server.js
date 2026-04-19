import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

dotenv.config();
const PORT = process.env.PORT || 8000;

const startServer = async() => {
    try{
       await  connectDB();
       app.listen(PORT, () => {
        console.log(`Server is running on ${PORT}`);
       });
    }
    catch(err){
        console.log("Failed to start the server", err.message);
        process.exit(1);
    }
}
startServer();