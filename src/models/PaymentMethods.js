import mongoose from "mongoose";

const paymentMethodSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: String,
        enum: ['credit_card', 'paypal', 'bank_transfer'],
        required: true
    },
    cardNumber: {
        type: String,
        required: true,
        max: 16,
        trim: true
    },
    cardHolderName: {
        type: String,
        required: true,
        trim: true
    },
    expirationDate: {
        type: String,
        required: true,
        trim: true
    },
    paypalEmail: {
        type: String,
        trim: true
    },
    bankName: {
        type: String,
        trim: true
    },
    accountNumber: {
        type: String,
        trim: true
    },
    isDefault: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default:true
    },
    cvv: {
        type: String,
        required: true,
        max: 4,
        trim: true
    }
}, { timestamps: true });

const PaymentMethod = mongoose.model("paymentMethod", paymentMethodSchema);

export default PaymentMethod;