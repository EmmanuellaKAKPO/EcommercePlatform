const express = require("express");
const router = express.Router();

const { getStats, getAllOrders, updateOrderStatus } = require("../controllers/adminController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
// const adminMiddleware = require("../middleware/adminMiddleware");

// route protégée admin
router.get("/stats", authMiddleware, adminMiddleware, getStats);
router.get("/", authMiddleware, adminMiddleware, getAllOrders);
router.put("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;