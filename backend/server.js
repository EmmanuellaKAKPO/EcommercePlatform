require("dotenv").config();

// const express = require("express");
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/database");

const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

// app.use("/api/admin", adminRoutes);
const app = express();


app.use(cors()); //autorise la requête venant du frontend
app.use(express.json()); //permet de lire les données json envoyées
connectDB() //i les routes veulent accéder à la base de données, elle doit être déjà connectée.

app.get("/", (req, res) => {
  res.send("API Ecommerce fonctionne");
});

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});

///traiter req = recoit la requete ,analyse sa , fait recour a la bd, renvoi la rep