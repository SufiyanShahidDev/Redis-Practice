import mongoose, { mongo } from 'mongoose';


const productSchema = new mongoose.Schema({
    title : String,
    description : {
        type : String,
        required: true
    }
})


const Product = mongoose.model("product",productSchema )

export default Product