import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/db.js';
import productRoutes from './routes/productRoute.js';

// import { createClient } from "redis"

dotenv.config()



const app = express()
const PORT = process.env.PORT || 5500;
app.use(express.json());    

// export const redisClient = createClient({
//     url: process.env.REDIS_URL
// });

// redisClient.on("error", (err) => {
//     console.error("Redis Error:", err);
// });

// (async () => {
//     await redisClient.connect();
// console.log("REDIS CONNECTED")
// })();





app.get("/api/health", (req, res) => {
    res.status(200).json({
        status : "true",
        message : "health is good"
    })
})

app.use("/api/product/", productRoutes)



app.listen(PORT , () => {
    console.log(`Server is listening on port ${PORT}`);
    connectDB()
})