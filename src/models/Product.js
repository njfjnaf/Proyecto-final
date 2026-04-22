import mongoose from "mongoose";

const prodcutSchema = new mongoose.Schema ({
    name: {
        type : String,
        required : true,
        trim : true
    },
    description: {
        type : String
    }, 
    price: {
        type: Number,
        required: true
    },
    stock: {
        type: String,
        default: "https://placeholder.co/600x400"
    },
    category: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "category"
    }, }, { timestamps: true });

    const Product = mongoose.model("product", prodcutSchema);

    export default Product;