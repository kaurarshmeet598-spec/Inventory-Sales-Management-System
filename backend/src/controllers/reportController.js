const Sale = require("../models/Sale");
const Product = require("../models/Product");

const getReports = async (req, res) => {
    try {

        const sales = await Sale.find({ user: req.user.id });
        const products = await Product.find({ user: req.user.id });

        res.json({
            sales,
            products
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getReports };