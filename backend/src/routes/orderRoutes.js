const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/OrderController");

const { authMiddleware } = require("../middleware/authMiddleware");
const {adminMiddleware} = require("../middleware/authMiddleware");

// user
router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);

// admin
// router.get("/", authMiddleware, adminMiddleware, getAllOrders);
// router.put("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;