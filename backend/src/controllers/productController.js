const Product = require("../models/Product");

/* ADD PRODUCT  */
exports.addProduct = async (req, res) => {
    try {
        const {
            name,
            category,
            quantity,
            costPrice,
            lowStockLimit
        } = req.body;

        const product = await Product.create({
            user: req.user.id,
            name,
            category,
            quantity,
            costPrice,
            lowStockLimit: lowStockLimit || 5
        });

        res.status(201).json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/* GET PRODUCTS */
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        });

        res.json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/* UPDATE PRODUCT */
exports.updateProduct = async (req, res) => {
    try {

        const {
            name,
            category,
            quantity,
            costPrice,
            lowStockLimit
        } = req.body;

        const updatedProduct = await Product.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                name,
                category,
                quantity,
                costPrice,
                lowStockLimit
            },
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(updatedProduct);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/*  RESTOCK PRODUCT */
exports.restockProduct = async (req, res) => {
    try {

        const { quantity } = req.body;

        const product = await Product.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        product.quantity += Number(quantity);

        await product.save();

        res.json({
            message: "Stock updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/*  DELETE PRODUCT */
exports.deleteProduct = async (req, res) => {
    try {

        const deletedProduct = await Product.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};