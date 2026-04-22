import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true,
        default: "https://placeholder.co/600x400"
    },
    parentsCategory:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        default: null
    }
}, { timestamps: true });

const Category = mongoose.model("category", categorySchema);

export default Category;