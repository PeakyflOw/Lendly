import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/database.js";
import userRoutes from "./routes/userRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express(); //creates the app


//middleware

app.use(cors()); //app.use() registers the middleware
app.use(express.json());

//connect to MongoDB
await connectDB();

app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/request", requestRoutes);
app.use("/api/auth", authRoutes);


//homepage route
app.get("/", (req,res) =>{ 
    //app.get() defines a GET route 
    //|req: incomming request |res: server response
    res.send("Welcome to Lendly!");
});

//health check route 
app.get("/api/health", (req,res)=>{
    res.json({
        //res.JSON sends a JSON response
        success: true,
        message: "Lendly server is running!"
    });
});

app.use(errorMiddleware);

//start server 
const PORT = process.env.PORT || 5000;

// app.listen(PORT, ()=>{
//     //app.listen() starts the HTTP server
//     console.log(`Lendly running on port ${PORT}`);
// });

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Lendly running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();