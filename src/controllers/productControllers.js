import Products from "../models/Product.js";

const searchProducts = async (req, res, next) => {
    try {
        const { name, minPrice, maxPrice, category } = req.query;
        let filter = {};
        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }
        if (minPrice) {
            filter.price = { ...filter.price, $gte: parseFloat(minPrice) };
        }
        if (maxPrice) {
            filter.price = { ...filter.price, $lte: parseFloat(maxPrice) };
        }
        if (category) {
            filter.category = category;
        }
        const products = await Products.find(filter).populate("category");
        res.json(products);
    
        let filters = {
    name: { $regex: "", $options: "i" },
    price: {},
    category: ""
};

if (q) {
    filters.$or = [
        { name: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
    ];
}
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function getProducts(req, res, next) {
    try {   
        const products = await Products.find().populate("category");
        res.json(products);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function getProductById(req, res, next) {
    try {        const id = req.params.id;
        const product = await Products.findById(id).populate("category");
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getProductsByCategory(req, res, next) {
    try {
        const categoryId = req.params.id;
        const products = await Products.find
            ({ category: categoryId })
            .populate("category");
        if (!products || products.length === 0) {
            return res.status(404).json({ message: "No products found for this category" });
        }
        res.json(products);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function createProduct(req, res, next) {
    try {
        const { name, price, category } = req.body;
        if (!name || !price || !category) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newProduct = new Products({ name, price, category });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateProduct(req, res, next) {
    try {        const id = req.params.id;
        const { name, price, category } = req.body;
        const updatedProduct = await Products.findByIdAndUpdate(
            id,
            { name, price, category },
            { new: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(updatedProduct);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteProduct(req, res, next) {
    try {        const id = req.params.id;
        const deletedProduct = await Products.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

export { getProducts, getProductById, getProductsByCategory, createProduct, updateProduct, deleteProduct, searchProducts };
