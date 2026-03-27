const Order = require("../models/Order");
const Cart = require("../models/Cart");

 
/*  Créer une commande à partir du panier (valider l’achat)*/

exports.createOrder = async (req, res) => {
  try {
    // récupérer le panier
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Panier vide" });
    }

    // calcul du total
    const totalPrice = cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);

    // créer la commande
    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      totalPrice,
      paymentMethod: "cash_on_delivery",
      status: "pending"
    });

    // vider le panier
    cart.items = [];
    await cart.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.product");

    if (!order) {
      return res.status(404).json({ message: "Commande non trouvée" });
    }

    // 🔐 sécurité
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// exports.getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find()
//       .populate("user", "name email")
//       .populate("items.product");

//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// exports.updateOrderStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     const order = await Order.findById(req.params.id);

//     if (!order) {
//       return res.status(404).json({ message: "Commande non trouvée" });
//     }

//     order.status = status;

//     await order.save();

//     res.json(order);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };