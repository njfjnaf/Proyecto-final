import PaymentMethods from '../models/PaymentMethods.js';

async function getPaymentMethods(req, res, next) {
    try {
        const paymentMethods = await PaymentMethods.find().populate("user");
        res.json(paymentMethods);
    } catch (error) {
        console.error(error);
        next(error);
    }                                          
};

async function getPaymentMethodById(req, res, next) {
    try {        const id = req.params.id;
        const paymentMethod = await PaymentMethods.findById(id).populate("user");
        if (!paymentMethod) {
            return res.status(404).json({ message: "Payment method not found" });
        }
        res.json(paymentMethod);
    }
    catch (error) {
        console.error(error);
        next(error);
    }
};

async function getPaymentMethodByUser(req, res, next) {
    try {
        const userId = req.params.id;
        const paymentMethods = await PaymentMethods.find({ user: userId }).populate("user");
        if (!paymentMethods || paymentMethods.length === 0) {
            return res.status(404).json({ message: "No payment methods found for this user" });
        }
        res.json(paymentMethods);
    } catch (error) {  
        console.error(error);
        next(error);
    }
};

async function createPaymentMethod(req, res, next) {
    try {
        const { user, type, details } = req.body;
        if (!user || !type || !details) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newPaymentMethod = new PaymentMethods({ user, type, details });
        const savedPaymentMethod = await newPaymentMethod.save();
        res.status(201).json(savedPaymentMethod);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function updatePaymentMethod(req, res, next) {
    try {        const id = req.params.id;
        const { user, type, details } = req.body;
        const updatedPaymentMethod = await Payment
            .findByIdAndUpdate(
                id,
                { user, type, details },    
                { new: true }
            );
        if (!updatedPaymentMethod) {
            return res.status(404).json({ message: "Payment method not found" });
        }
        res.json(updatedPaymentMethod);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deletePaymentMethod(req, res, next) {
    try {        const id = req.params.id;
        const deletedPaymentMethod = await PaymentMethods.findByIdAndDelete(id);
        if (!deletedPaymentMethod) {
            return res.status(404).json({ message: "Payment method not found" });
        }
        res.json({ message: "Payment method deleted successfully" });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

export { getPaymentMethods, getPaymentMethodById,getPaymentMethodByUser, createPaymentMethod, updatePaymentMethod, deletePaymentMethod };