import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.post("/products", async (req, res) => {
    const product = req.body;

    if (!product.name || !product.price || !product.description || !product.image) {
        return res.status(400).json({ message: "Please provide all the required fields" });
    }

    const newProduct = new Product(product);
    try {
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.listen(5000, () => {
    connectDB();
    console.log("Server is running on port http://localhost:5000");
});



