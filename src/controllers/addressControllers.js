import Address from "../models/Address.js";

async function getAddress(req, res, next) {
    try {
        const address = await Address.find().populate("user");
        res.json(address);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function getAddressById(req, res, next) {
    try {        const id = req.params.id;
        const address = await Address.findById(id).populate("user");
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.json(address);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function getAddressByUser(req, res, next) {
    try {
        const userId = req.params.id;
        const address = await Address.findOne({ user: userId }).populate("user");
        if (!address) {
            return res.status(404).json({ message: "No address found for this user" });
        }
        res.json(address);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function createAddress(req, res, next) {  
    try {
        const { user, street, city, state, zip } = req.body;
        if (!user || !street || !city || !state || !zip) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newAddress = new Address({ user, street, city, state, zip });
        const savedAddress = await newAddress.save();
        res.status(201).json(savedAddress);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function updateAddress(req, res, next) {
    try {        const id = req.params.id;
        const { user, street, city, state, zip } = req.body;
        const updatedAddress = await Address.findByIdAndUpdate(
            id,
            { user, street, city, state, zip },
            { new: true }
        );
        if (!updatedAddress) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.json(updatedAddress);
    } catch (error) {
        console.error(error);
        next(error);
    }
};

async function deleteAddress(req, res, next) {
    try {
        const id = req.params.id;
        const deletedAddress = await Address.findByIdAndDelete(id);
        if (!deletedAddress) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.status(204).send();
    } catch (error) {
        console.error(error);
        next(error);
    }
}

export { getAddress, getAddressById, getAddressByUser, createAddress, updateAddress, deleteAddress };