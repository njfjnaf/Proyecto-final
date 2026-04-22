import category from "../models/category.js";

async function getCategories(req, res, next) {
    try {
        const categorys = await category.find();
        res.json(categorys);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getCategoryById(req, res, next) {
    try {
        const id = req.params.id;
        const categorys = await category.findById(id);
        if (!categorys) {
            return res.status(404).json({ message: "category not found" });
        }
        res.json(categorys);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function createCategory(req, res, next) {
    try {
        const { name, description } = req.body;
        if (!name || !description) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newCategory = new category({ name, description });
        const savedCategory = await newCategory.save();
        res.status(201).json(savedCategory);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateCategory(req, res, next) {
    try {
        const id = req.params.id;
        const { name, description } = req.body;
        const updatedCategory = await category.findByIdAndUpdate(
            id,
            { name, description },
            { new: true }
        );
        if (!updatedCategory) {
            return res.status(404).json({ message: "category not found" });
        }
        res.json(updatedCategory);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteCategory(req, res, next) {
    try {
        const id = req.params.id;
        const deletedCategory = await category.findByIdAndDelete(id);
        if (!deletedCategory) {
            return res.status(404).json({ message: "category not found" });
        }
        res.json({ message: "category deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

export { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
