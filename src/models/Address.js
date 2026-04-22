import mongoose from "mongoose";

const addressScherma = new mongoose.Schema ({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    address:{
        type: String,
        required: true,
        trim: true
    }, 
    city:{
        type:String,
        required:true,
        trim:true
    },
    state:{
        type:String,
        required:true,
        trim:true
    },
    postalCode:{
        type:String,
        required:true,
        min:4,
        max:6,
        trim:true
    },
    isDefault:{
        type:Boolean,
        default:false
    },
    addressType:{
        type:String,
        enum:['home','work', 'other'],
        default:'home'
    }
}, { timestamps: true });

const Address = mongoose.model("address", addressScherma);

export default Address;
