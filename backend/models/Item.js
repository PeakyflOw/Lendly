
import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String,
        match: /^data:image\/jpeg;base64,/
    },

    category: {
        type: String,
        required: true
    },

    condition: {
        type: String,
        enum: ["New", "Good", "Fair", "Poor"],
        required: true
    },

    status: {
        type: String,
        enum: ["available", "borrowed", "unavailable"],
        default: "available"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Item = mongoose.model("Item", itemSchema);

export default Item;
