const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

const getStats = async (req, res) => {
  try {
    // compter les documents
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();

    // calcul du chiffre d'affaires
    const orders = await Order.find();

    const totalRevenue = orders.reduce((total, order) => {
      return total + order.totalPrice;
    }, 0);

    res.json({
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Commande non trouvée" });
    }

    order.status = status;

    await order.save();

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = { getStats, getAllOrders, updateOrderStatus };