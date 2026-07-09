const Sale = require("../models/Sale");
const Product = require("../models/Product");

/* ADD SALE*/
exports.addSale = async (req, res) => {
    try {
        const { customerName, items, discount = 0, saleDate } = req.body;
        let grandTotal = 0;
        let totalCost = 0;
        const finalItems = [];

        for (let item of items) {

            const product = await Product.findOne({
                _id: item.productId,
                user: req.user.id
            });

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.quantity < item.quantity) {
                return res.status(400).json({
                    message: `${product.name} out of stock`
                });
            }

            const qty = Number(item.quantity);
            const sellingPrice = Number(item.sellingPrice);

            const itemTotal = sellingPrice * qty;
            const itemCost = product.costPrice * qty;
            const itemProfit = itemTotal - itemCost;

            grandTotal += itemTotal;
            totalCost += itemCost;

            /* STOCK REDUCE */
            product.quantity -= qty;
            await product.save();

            /* SAVE DATA */
            finalItems.push({
                product: product._id,
                productName: product.name,
                category: product.category,   
                quantity: qty,
                sellingPrice: sellingPrice,
                costPrice: product.costPrice,
                itemTotal: itemTotal,
                itemProfit: itemProfit
            });
        }

        /* DISCOUNT */
        const discountAmount = grandTotal * Number(discount) / 100;
        grandTotal = grandTotal - discountAmount;

        /* FINAL PROFIT */
        const totalProfit = grandTotal - totalCost;

        const sale = await Sale.create({
            user: req.user.id,
            customerName,
            items: finalItems,
            discount,
            grandTotal,
            totalProfit,
            saleDate: new Date(saleDate)
        });

        res.status(201).json(sale);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/*  GET SALES */
exports.getSales = async (req, res) => {
    try {
        const sales = await Sale.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json(sales);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};