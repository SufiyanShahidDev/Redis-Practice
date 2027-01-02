import productRoutes from "./src/routes/productRoute";
import express from express
import dotenv from dotenv
import connectDB from "./src/db/db";

dotenv.config()

const app = express();
const port = process.env.PORT || 3000
app.use(express.json())

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: true,
        message: "Health is wealth"
    })
})

app.use("/api/product/", productRoutes)

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`);
    connectDB()
})