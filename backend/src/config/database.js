// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     await mongoose.connect("mongodb://localhost:27017/ecommerce");

//     console.log("MongoDB connecté");
//   } catch (error) {
//     console.error(error);
//   }
// };

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://emmanuellekakpo97_db_user:2ApnVQFpz3ktMclv@cluster0.d0mmm3v.mongodb.net/productsDB",
      {
        ssl: true,
        tlsAllowInvalidCertificates: true,
        tlsAllowInvalidHostnames: true,
        retryWrites: true,
        w: "majority"
      }
    );

    console.log("MongoDB connectéeeee");
  } catch (error) {
    console.error("Erreur connexion MongoDB:", error);
    process.exit(1);
  }
};

module.exports = connectDB;

// la connexion à la base de données
// les variables d’environnement
// les paramètres du serveur
// les clés d’API
