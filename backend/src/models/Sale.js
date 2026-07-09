const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            productName: String,
            category: String,
            quantity: Number,
            sellingPrice: Number,
            costPrice: Number,
            itemTotal: Number,
            itemProfit: Number
        } ],
    discount: {
        type: Number,
        default: 0
    },
    grandTotal: Number,
    totalProfit: Number,
    saleDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model("Sale", saleSchema);