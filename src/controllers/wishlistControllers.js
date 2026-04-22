import Whishlist from '../models/WishList.js';

async function getWishlist(req, res, next) {
    try {
        const whishlists = await Whishlist.find().populate("user").populate("products.product");
        res.json(whishlists);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getWishlistById(req, res, next) {
    try {        const id = req.params.id;
        const whishlist = await Whishlist.findById(id).populate("user").populate("products.product");
        if (!whishlist) {
            return res.status(404).json({ message: "Whishlist not found" });
        }
        res.json(whishlist);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getWishlistByUser(req, res, next) {
    try {
        const userId = req.params.id;
        const whishlist = await Whishlist.findOne({ user: userId }).populate("user").populate("products.product");
        if (!whishlist) {
            return res.status(404).json({ message: "No whishlist found for this user" });
        }
        res.json(whishlist);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function createWishlist(req, res, next) {
    try {
        const { user, products } = req.body;
        if (!user || !products || !Array.isArray(products)) {
            return res.status(400).json({ error: "User and products array is required" });
        }
        const newWhishlist = new Whishlist({ user, products });
        const savedWhishlist = await newWhishlist.save();
        res.status(201).json(savedWhishlist);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateWishlist(req, res, next) {
    try {        const id = req.params.id;
        const { user, products } = req.body;
        const updatedWhishlist = await Whishlist.findByIdAndUpdate(
            id,
            { user, products },
            { new: true }
        );
        if (!updatedWhishlist) {
            return res.status(404).json({ message: "Whishlist not found" });
        }
        res.json(updatedWhishlist);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteWishlist(req, res, next) {
    try {
        const id = req.params.id;
        const deletedWhishlist = await Whishlist.findByIdAndDelete(id);
        if (!deletedWhishlist) {
            return res.status(404).json({ message: "Whishlist not found" });
        }
        res.json({ message: "Whishlist deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);

    }
};

export {getWishlist,getWishlistById,getWishlistByUser,createWishlist,updateWishlist,deleteWishlist};