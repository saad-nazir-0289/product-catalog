import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    category: String,
    brand: String,
    rating: Number,
    numReviews: Number,
    stock: Number,
    isFeatured: Boolean,
    isDeleted: Boolean,
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
//products
export default Product;