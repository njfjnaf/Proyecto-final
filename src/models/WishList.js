import mongoose from "mongoose";

const WishListSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true
    }]
}, { timestamps: true });

const WishList = mongoose.model("wishlist", WishListSchema);

export default WishList;