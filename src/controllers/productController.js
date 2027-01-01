import Product from '../models/product.js'


const addProduct = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        status: false,
        message: "all fields are required!",
      });
    }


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

    const allProducts = await Product.find();

  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};



const updateProduct = async (req, res) => {
  try {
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
