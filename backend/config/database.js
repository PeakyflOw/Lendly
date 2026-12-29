// import mongoose from "mongoose"; //import mongoDB from library

// const connectDB = async () => { 
//     //connectDB is a function declaration 
//     //async() allows asynchronous operations inside the function
//     try{ //executes code that might produce an error
//         await //waits for the database to complete
//         mongoose.connect(process.env.MONGODB_URI);
//         console.log("MongoDB connected successfuly!");
//     }
//     catch (error){ //catch() handles an error if something goes wrong
//         console.error("Database connection failed:", error.message);
//         process.exit(1); //stops app if db_connection failed 
//     }
// };

// export default connectDB; //makes the function available to other files

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGODB_URI);
//     console.log(`MongoDB Atlas connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error(`Error: ${error.message}`);
//     process.exit(1);
//   }
// };

// export default connectDB;


import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

const connectDB = async () => {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("Supabase PostgreSQL connected!");
        console.log("Database time:", result.rows[0].now);

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

export { pool };
export default connectDB;

