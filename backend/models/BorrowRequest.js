import mongoose from "mongoose";

const borrowRequestSchema = new mongoose.Schema({
    item: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Item",
        required: true
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    borrower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    requestDate: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "approved", "rejected", "borrowed", "return_requested" , "returned"],
        default: "pending"
    },

    returnedAt: {
        type: Date,
        default: null
    }
});

const BorrowRequest = mongoose.model(
    "BorrowRequest",
    borrowRequestSchema
);

export default BorrowRequest;
