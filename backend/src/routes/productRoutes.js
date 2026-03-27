const express = require("express");
const router = express.Router();
const {authMiddleware, adminMiddleware }= require("../middleware/authMiddleware");
// const adminMiddleware = require("../middleware/adminMiddleware");

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");


// Routes publiques
router.get("/", getProducts);
router.get("/:id", getProductById);

// Routes protégées (admin seulement)
router.post("/", authMiddleware, adminMiddleware, createProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;

// authMiddleware : vérifie que l’utilisateur est connecté (token JWT valide)
// adminMiddleware : vérifie que l’utilisateur a le rôle admin
