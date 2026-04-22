import order from "../models/order.js";

async function getOrders(req, res, next) {
    try {
        const orders = await order.find().populate("user").populate("products.product");
        res.json(orders);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getOrderById(req, res, next) {
    try {        const id = req.params.id;
        const orders = await order.findById(id).populate("user").populate("products.product");
        if (!orders) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(orders);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getOrdersByUser(req, res, next) {
    try {
        const userId = req.params.id;
        const orders = await order.find({ user: userId }).populate("user").populate("products.product");
        if (!orders || orders.length === 0) {
            return res.status(404).json({ message: "No orders found for this user" });
        }
        res.json(orders);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function createOrder(req, res, next) {
    try {
        const { user, products, total } = req.body;
        if (!user || !products || !total) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newOrder = new order({ user, products, total });
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateOrder(req, res, next) {
    try {        const id = req.params.id;
        const { user, products, total } = req.body;
        const updatedOrder = await order.findByIdAndUpdate(
            id,
            { user, products, total },
            { new: true }
        );
        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(updatedOrder);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteOrder(req, res, next) {
    try {        const id = req.params.id;
        const deletedOrder = await order.findByIdAndDelete(id);
        if (!deletedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json({ message: "Order deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

export { getOrders, getOrderById, getOrdersByUser, createOrder, updateOrder, deleteOrder };