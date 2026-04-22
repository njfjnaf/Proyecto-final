import Users from "../models/User.js";

async function getUsers(req, res, next) {
    try {
        const users = await Users.find();
        res.json(users);
    } catch (error) {
        console.error(error);
        next(error);
    }
}

async function getUserById(req, res, next) {
    try {
        const id = req.params.id;
        const user = await Users.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        next(error);
    }
}
async function createUser(req, res, next) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newUser = new Users({ name, email, password });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateUser(req, res, next) {
    try {
        const id = req.params.id;
        const { name, email, password } = req.body;
        const updatedUser = await Users.findByIdAndUpdate(
            id,
            { name, email, password },
            { new: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteUser(req, res, next) {
    try {
        const id = req.params.id;
        const deletedUser = await Users.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

export { getUsers, getUserById, createUser, updateUser, deleteUser };