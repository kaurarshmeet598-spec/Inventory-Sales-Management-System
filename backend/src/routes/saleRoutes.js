const express = require("express");
const router = express.Router();

const {
   addSale,
   getSales
} = require("../controllers/saleController");

const authMiddleware =
require("../middleware/authMiddleware");

router.post("/", authMiddleware, addSale);
router.get("/", authMiddleware, getSales);

module.exports = router;