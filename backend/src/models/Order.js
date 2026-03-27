const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      quantity: Number
    }
  ],

  totalPrice: {
    type: Number,
    required: true
  },

  paymentMethod: {
    type: String,
    default: "cash_on_delivery"
  },

  status: {
    type: String,
    default: "pending" // pending, delivered, cancelled
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);