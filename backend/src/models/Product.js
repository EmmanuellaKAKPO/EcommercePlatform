const mongoose = require("mongoose")

// mongoose permet a node js de comm avec MONGODB
//un produit doit contenir ces champs

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  price: {
    type: Number,
    required: true
  },

  category: String,
  image: String
  // stock: {
  //   type: Number,
  //   default: 0
  // },

  // createdAt: {
  //   type: Date,
  //   default: Date.now
  // }
});

module.exports = mongoose.model("Product", productSchema);
