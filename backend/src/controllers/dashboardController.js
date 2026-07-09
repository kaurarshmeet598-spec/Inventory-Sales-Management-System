const Product = require("../models/Product");
const Sale = require("../models/Sale");

exports.getDashboard = async (req, res) => {
    try {
        const products = await Product.find({ user: req.user.id });
        const sales = await Sale.find({ user: req.user.id });

        const categories = [...new Set(products.map(p => p.category))];

        let lowStock = 0;
        let totalSales = 0;

        products.forEach(product => {
            if (product.quantity < 10) lowStock++;
        });

        sales.forEach(sale => {
            totalSales += sale.grandTotal;
        });

        /* lowest stock first */
        const lowStockProducts = [...products]
            .sort((a, b) => a.quantity - b.quantity)
            .slice(0, 10);

        res.json({
            totalProducts: products.length,
            totalCategories: categories.length,
            lowStock,
            totalSales,
            products: lowStockProducts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};