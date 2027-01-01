import { json } from 'body-parser';
// import { redisClient } from '../app.js';
import Product from '../models/product.js'


const addProduct = async (req, res) => {
  try {
    const { title, description } = req.body;

    // if (!title || !description) {
    //   return res.status(400).json({
    //     status: false,
    //     message: "all fields are required!",
    //   });
    // }


    const product = new Product(req.body)

    await product.save()

    return res.status(200).json({
      status: true,
      message: "product added successfully",
    });


  } catch (error) {


    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }


};




const getAllProducts = async (req, res) => {
  try {

    // const cacheKey = `product`;

    // const cachedData = await redisClient.get(cacheKey);

    // console.log(cachedData , "Cached Data --->");
    
    // if(cachedData){
    //      console.log("Cache Hit");

    //     return res.status(200).json({
    //         status:true,
    //         message:"data from redis",
    //         products: JSON.parse(cachedData)
    //         }
    //     );
    // }


    // console.log("cache miss")

    const allProducts = await Product.find();

    // await redisClient.set(cacheKey , JSON.stringify(allProducts), {EX: 300});

    return res.status(200).json({
      status: true,
      message: "get products successfully",
      data: allProducts,
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};



const updateProduct = async (req, res) => {
  try {

  // redisClient.del(`product`)

    return res.status(200).json({
      status: true,
      message: "update products successfully",
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};




export { getAllProducts, addProduct, updateProduct };
