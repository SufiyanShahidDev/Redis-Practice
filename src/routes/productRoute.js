import express from 'express';
import { addProduct, getAllProducts, updateProduct } from '../controllers/productController.js';

const productRoutes = express.Router()



productRoutes.post("/", addProduct )
productRoutes.get("/",  getAllProducts)
productRoutes.put("/",  updateProduct)







export default productRoutes