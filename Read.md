# 🛍️ Plateforme E-Commerce Moderne

Une plateforme e-commerce complète et moderne construite avec **React**, **Node.js**, **MongoDB** et **Stripe**. Ce projet est conçu pour acquérir des compétences pratiques en développement full-stack.

---

## 📋 Table des Matières

1. [Vue d'ensemble](#vue-densemble)
2. [Fonctionnalités principales](#fonctionnalités-principales)
3. [Architecture du projet](#architecture-du-projet)
4. [Stack technique](#stack-technique)
5. [Guide d'installation](#guide-dinstallation)
6. [Structure des dossiers](#structure-des-dossiers)
7. [Concepts d'apprentissage](#concepts-dapprentissage)
8. [Guide complet des fonctionnalités](#guide-complet-des-fonctionnalités)
9. [Variables d'environnement](#variables-denvironnement)
10. [API Documentation](#api-documentation)
11. [Roadmap de développement](#roadmap-de-développement)

---

## 👁️ Vue d'ensemble

Cette plateforme e-commerce est un projet complet de démonstration/apprentissage qui couvre :

- **Frontend** : Interface React moderne et responsive
- **Backend** : API REST avec Node.js/Express
- **Base de données** : MongoDB pour la persistance des données
- **Paiement** : Intégration Stripe pour les transactions sécurisées
- **Authentification** : Gestion des utilisateurs et des sessions
- **Gestion d'inventaire** : Suivi des stocks et des produits
- **Panier** : Gestion complète du panier d'achat
- **Commandes** : Historique et suivi des commandes

---

## ✨ Fonctionnalités principales

### 🛒 Gestion du panier
- [x] Ajouter/supprimer des produits au panier
- [x] Modifier les quantités
- [x] Calcul automatique du total
- [x] Persistance du panier (localStorage/session)
- [x] Affichage du nombre d'articles
- [x] Estimation des taxes et frais de port

### 👤 Authentification et profil utilisateur
- [x] Inscription utilisateur
- [x] Connexion/déconnexion
- [x] Profil utilisateur
- [x] Modification des informations personnelles
- [x] Historique de commandes
- [x] Adresses d'expédition sauvegardées
- [x] Rôles (utilisateur, admin)

### 📦 Catalogue de produits
- [x] Affichage de tous les produits
- [x] Recherche et filtrage par catégorie
- [x] Tri par prix, popularité, nouveauté
- [x] Pagination
- [x] Détails complets du produit
- [x] Images en haute résolution
- [x] Avis et notes des clients
- [x] Produits similaires

### 💳 Paiement
- [x] Intégration Stripe (cartes de crédit)
- [x] Validation des informations de facturation
- [x] Gestion des erreurs de paiement
- [x] Reçus et confirmations
- [x] Support de plusieurs devises (optionnel)

### 📊 Gestion d'inventaire
- [x] Suivi des stocks en temps réel
- [x] Alertes de stock faible
- [x] Mise à jour automatique après achat
- [x] Produits en rupture de stock
- [x] Prévisions de stock (optionnel)

### 🏪 Tableau de bord administrateur
- [x] Gestion des produits (CRUD)
- [x] Gestion des catégories
- [x] Gestion des commandes
- [x] Statistiques de ventes
- [x] Gestion des utilisateurs
- [x] Rapports d'inventaire

### 📱 Responsive Design
- [x] Interface mobile-first
- [x] Adapter à tous les écrans (mobiles, tablettes, desktop)
- [x] Navigation intuitive

### 💬 Commentaires et avis
- [x] Laisser des commentaires sur les produits
- [x] Notation (1-5 étoiles)
- [x] Modération des avis
- [x] Affichage des avis vérifiés

### 🔍 SEO et Performance
- [x] Meta tags optimisés
- [x] Sitemap.xml
- [x] Robots.txt
- [x] Compression des images
- [x] Lazy loading
- [x] Caching

---

## 🏗️ Architecture du projet

### Architecture globale
```
┌─────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                    │
│  Pages, Composants, État global (Redux/Context)         │
└─────────────────┬───────────────────────────────────────┘
                  │ HTTP/REST API
┌─────────────────▼───────────────────────────────────────┐
│                  BACKEND (Node.js/Express)              │
│  Routes, Contrôleurs, Middlewares, Services             │
└─────────────────┬───────────────────────────────────────┘
                  │ Requêtes/Réponses
┌─────────────────▼───────────────────────────────────────┐
│            BASE DE DONNÉES (MongoDB)                    │
│  Collections: Utilisateurs, Produits, Commandes, etc.   │
└─────────────────────────────────────────────────────────┘

Services externes:
┌─────────────────────────────────────────────────────────┐
│ Stripe API │ Sendgrid/Nodemailer │ AWS S3 (images)     │
└─────────────────────────────────────────────────────────┘
```

### Flux de données (exemple : achat produit)
1. L'utilisateur ajoute un produit au panier (Frontend)
2. Le panier est mis à jour dans l'état React
3. L'utilisateur procède au paiement
4. Appel API POST `/api/orders` avec les détails
5. Backend valide la commande
6. Appel à Stripe pour traiter le paiement
7. Si succès: créer la commande en BD, réduire le stock
8. Réponse au frontend avec confirmation
9. Affichage de la page de confirmation

---

## 🛠️ Stack technique

### Frontend
| Technologie | Version | Usage |
|-------------|---------|-------|
| React | 18+ | Framework UI |
| React Router | 6+ | Routage |
| Redux / Context API | - | Gestion d'état global |
| Axios | - | Requêtes HTTP |
| Tailwind CSS ou Material-UI | - | Styling |
| React Hook Form | - | Gestion de formulaires |
| Stripe.js | - | Intégration Stripe côté client |

### Backend
| Technologie | Version | Usage |
|-------------|---------|-------|
| Node.js | 16+ | Runtime JavaScript |
| Express.js | 4+ | Framework web |
| MongoDB | 4+ | Base de données NoSQL |
| Mongoose | 5+ | ODM pour MongoDB |
| JWT (jsonwebtoken) | - | Authentification |
| bcryptjs | - | Hachage des mots de passe |
| dotenv | - | Variables d'environnement |
| Stripe Node SDK | - | Intégration Stripe |
| Multer | - | Upload de fichiers |
| Express Validator | - | Validation des données |

### Tools et Services
| Outil | Usage |
|-------|-------|
| Git/GitHub | Contrôle de version |
| Postman | Test des APIs |
| MongoDB Atlas | BD cloud (optionnel) |
| Stripe Dashboard | Gestion des paiements |

---

## 📥 Guide d'installation

### Prérequis
- Node.js 16+ et npm 7+
- MongoDB 4.4+ (local ou Atlas)
- Compte Stripe (clés API)
- Git

### 1. Cloner le repositoire
```bash
git clone https://github.com/votre-username/ecommerce-platform.git
cd ecommerce-platform
```

### 2. Installation du Backend
```bash
cd backend
npm install
```

### 3. Configuration Backend
Créer un fichier `.env` dans le dossier `backend`:
```env
# Serveur
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/ecommerce
# ou
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# JWT
JWT_SECRET=votre_secret_jwt_tres_long_et_aleatoire
JWT_EXPIRE=7d

# Stripe
STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx

# Email (optionnel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe

# CORS
CORS_ORIGIN=http://localhost:3000

# AWS S3 (optionnel)
AWS_BUCKET_NAME=your-bucket
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=xxxx
AWS_SECRET_ACCESS_KEY=xxxx
```

### 4. Lancer le Backend
```bash
npm start
# ou pour le mode développement avec auto-reload
npm run dev
```
Le serveur démarre sur `http://localhost:5000`

### 5. Installation du Frontend
```bash
cd ../frontend
npm install
```

### 6. Configuration Frontend
Créer un fichier `.env` dans le dossier `frontend`:
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxx
REACT_APP_ENVIRONMENT=development
```

### 7. Lancer le Frontend
```bash
npm start
```
L'application s'ouvre automatiquement sur `http://localhost:3000`

---

## 📂 Structure des dossiers

```
ecommerce-platform/
│
├── backend/
│   ├── src/
│   │   ├── controllers/          # Logique métier (panier, commandes, produits)
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── orderController.js
│   │   │   ├── cartController.js
│   │   │   ├── userController.js
│   │   │   └── adminController.js
│   │   │
│   │   ├── models/               # Schémas MongoDB/Mongoose
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Order.js
│   │   │   ├── Cart.js
│   │   │   ├── Category.js
│   │   │   ├── Review.js
│   │   │   └── PaymentTransaction.js
│   │   │
│   │   ├── routes/               # Définition des routes API
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── adminRoutes.js
│   │   │
│   │   ├── middleware/           # Middlewares (auth, validation, erreur)
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   ├── validationMiddleware.js
│   │   │   └── adminMiddleware.js
│   │   │
│   │   ├── services/             # Services réutilisables
│   │   │   ├── stripeService.js
│   │   │   ├── emailService.js
│   │   │   ├── inventoryService.js
│   │   │   ├── authService.js
│   │   │   └── productService.js
│   │   │
│   │   ├── utils/                # Fonctions utilitaires
│   │   │   ├── validators.js
│   │   │   ├── errorClasses.js
│   │   │   ├── formatters.js
│   │   │   └── constants.js
│   │   │
│   │   ├── config/               # Configuration
│   │   │   ├── database.js
│   │   │   ├── stripe.js
│   │   │   └── cors.js
│   │   │
│   │   └── app.js                # Initialisation Express
│   │
│   ├── .env                      # Variables d'environnement
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Point d'entrée
│
├── frontend/
│   ├── src/
│   │   ├── components/           # Composants React réutilisables
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── PaymentForm.jsx
│   │   │   └── ReviewForm.jsx
│   │   │
│   │   ├── pages/                # Pages/écrans
│   │   │   ├── Home.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderConfirmation.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   ├── OrderHistory.jsx
│   │   │   └── AdminDashboard.jsx
│   │   │
│   │   ├── context/              # Context API / Redux Store
│   │   │   ├── AuthContext.jsx
│   │   │   ├── CartContext.jsx
│   │   │   ├── ProductContext.jsx
│   │   │   └── notificationContext.jsx
│   │   │
│   │   ├── hooks/                # Custom Hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useCart.js
│   │   │   ├── useFetch.js
│   │   │   └── useNotification.js
│   │   │
│   │   ├── services/             # Services API
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   ├── cartService.js
│   │   │   ├── orderService.js
│   │   │   ├── userService.js
│   │   │   └── stripeService.js
│   │   │
│   │   ├── utils/                # Utilitaires
│   │   │   ├── axiosInstance.js
│   │   │   ├── constants.js
│   │   │   ├── formatters.js
│   │   │   └── validation.js
│   │   │
│   │   ├── styles/               # CSS global
│   │   │   ├── index.css
│   │   │   └── tailwind.css
│   │   │
│   │   ├── assets/               # Images, icônes
│   │   │   ├── images/
│   │   │   └── icons/
│   │   │
│   │   ├── App.jsx               # Composant principal
│   │   ├── index.jsx
│   │   └── setupTests.js         # Configuration tests
│   │
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── tailwind.config.js        # Configuration Tailwind (si utilisé)
│
├── README.md
└── .gitignore
```

---

## 🎓 Concepts d'apprentissage

### Backend - Concepts clés

#### 1. **RESTful API Design**
- Comprendre les méthodes HTTP (GET, POST, PUT, DELETE)
- Structure des URLs et des routes
- Codes de réponse HTTP (200, 201, 400, 401, 404, 500)
- Stateless authentication avec JWT

```javascript
// Exemple de route
app.get('/api/products', authMiddleware, getProducts);
app.post('/api/orders', authMiddleware, createOrder);
app.put('/api/products/:id', adminMiddleware, updateProduct);
app.delete('/api/cart/:itemId', authMiddleware, removeFromCart);
```

#### 2. **Authentification et autorisation**
- JWT (JSON Web Tokens) pour l'authentification stateless
- Hachage des mots de passe avec bcryptjs
- Middleware d'authentification
- Rôles et permissions (User vs Admin)

```javascript
// Middleware d'authentification
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Pas de token' });
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.userId = decoded.id;
  next();
};
```

#### 3. **Gestion des bases de données**
- Schémas et validations Mongoose
- Relations entre collections
- Indexation pour la performance
- Transactions ACID (optionnel)

```javascript
// Exemple de schéma Mongoose
const productSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { type: Schema.Types.ObjectId, ref: 'Category' }
});
```

#### 4. **Intégration Stripe**
- Paiements par carte de crédit
- Webhooks pour les événements Stripe
- Gestion des erreurs de paiement
- Refunds et remboursements

```javascript
// Exemple d'intégration Stripe
const paymentIntent = await stripe.paymentIntents.create({
  amount: orderTotal * 100,
  currency: 'usd',
  metadata: { orderId: order._id }
});
```

#### 5. **Gestion d'erreurs et validation**
- Validation des données d'entrée
- Messages d'erreur explicites
- Gestion centralisée des erreurs
- Logging des erreurs

#### 6. **Performance et sécurité**
- CORS pour les requêtes cross-origin
- Rate limiting
- Input validation et sanitization
- Variables d'environnement sensibles

### Frontend - Concepts clés

#### 1. **Components et JSX**
- Composants fonctionnels avec hooks
- Props et destructuring
- Composition de composants
- Réutilisabilité

```jsx
// Composant réutilisable
const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => onAddToCart(product.id)}>
        Ajouter au panier
      </button>
    </div>
  );
};
```

#### 2. **Hooks React**
- `useState` pour l'état local
- `useEffect` pour les side effects
- `useContext` pour partager l'état
- Custom hooks pour la réutilisabilité

```javascript
// Custom hook
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => setError(err));
  }, [url]);
  
  return { data, error };
};
```

#### 3. **Gestion d'état global**
- Context API pour partager l'état
- Redux pour les apps complexes
- État du panier, authentification
- État du filtrage et recherche

#### 4. **Routage avec React Router**
- Routes et navigation
- Paramètres d'URL
- Redirection après actions
- Routes protégées (PrivateRoute)

```jsx
// Routes protégées
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<ProductList />} />
  <Route element={<PrivateRoute />}>
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/orders" element={<OrderHistory />} />
  </Route>
</Routes>
```

#### 5. **Intégration Stripe côté client**
- Elements Stripe pour les formulaires
- Stripe.js pour la tokenization
- Gestion des erreurs de paiement
- Confirmations et messages

```javascript
// Intégration Stripe
import { CardElement, useStripe } from '@stripe/react-stripe-js';

const PaymentForm = () => {
  const stripe = useStripe();
  const handlePayment = async () => {
    const { token } = await stripe.createToken(cardElement);
    // Envoyer le token au backend
  };
};
```

#### 6. **Formulaires et validation**
- React Hook Form pour la gestion
- Validation côté client
- Messages d'erreur dynamiques
- Gestion des inputs

```javascript
// Avec React Hook Form
const { register, handleSubmit, errors } = useForm();
const onSubmit = (data) => console.log(data);

// Dans le JSX
<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register('email', { required: true })} />
  {errors.email && <span>Email requis</span>}
  <button type="submit">Soumettre</button>
</form>
```

#### 7. **Appels API et async/await**
- Axios ou Fetch API
- Gestion des promesses
- Async/await
- Gestion des erreurs

```javascript
// Avec async/await
const fetchProducts = async () => {
  try {
    const response = await axios.get('/api/products');
    setProducts(response.data);
  } catch (error) {
    setError(error.message);
  }
};
```

---

## 📖 Guide complet des fonctionnalités

### 1️⃣ Système d'authentification

**Points d'apprentissage :**
- Hachage de mots de passe (bcryptjs)
- Génération et validation JWT
- Stockage sécurisé du token
- Refresh tokens (optionnel)

**Endpoints:**
```
POST   /api/auth/register         - Inscription
POST   /api/auth/login            - Connexion
POST   /api/auth/logout           - Déconnexion
POST   /api/auth/refresh-token    - Renouvellement token
GET    /api/auth/me               - Profil actuel
```

**Implémentation :**
```javascript
// Backend - authController.js
exports.register = async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashedPassword });
  await user.save();
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token, user });
};
```

---

### 2️⃣ Gestion du panier

**Points d'apprentissage :**
- Ajout/suppression d'items
- Calcul des totaux
- Persistance des données
- Gestion des quantités

**Endpoints:**
```
GET    /api/cart                  - Récupérer le panier
POST   /api/cart                  - Ajouter au panier
PUT    /api/cart/:itemId          - Modifier quantité
DELETE /api/cart/:itemId          - Supprimer du panier
DELETE /api/cart                  - Vider le panier
```

**Structure des données :**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [
    {
      productId: ObjectId,
      quantity: Number,
      price: Number
    }
  ],
  total: Number,
  createdAt: Date
}
```

---

### 3️⃣ Catalogue de produits

**Points d'apprentissage :**
- Recherche et filtrage
- Pagination
- Tri multiple
- Gestion d'images

**Endpoints:**
```
GET    /api/products               - Liste (filtrage, pagination, tri)
GET    /api/products/:id           - Détails d'un produit
GET    /api/products/search        - Recherche
GET    /api/categories             - Catégories
POST   /api/products               - Créer (admin)
PUT    /api/products/:id           - Modifier (admin)
DELETE /api/products/:id           - Supprimer (admin)
```

**Exemple de requête complexe :**
```
GET /api/products?
  category=electronics
  &minPrice=100
  &maxPrice=1000
  &sort=price
  &order=asc
  &page=1
  &limit=20
```

---

### 4️⃣ Système de paiement Stripe

**Points d'apprentissage :**
- Créer des PaymentIntents
- Webhooks pour les confirmations
- Gestion des erreurs de paiement
- PCI compliance

**Endpoints:**
```
POST   /api/payments/create-intent  - Créer PaymentIntent
POST   /api/payments/confirm        - Confirmer le paiement
POST   /api/webhooks/stripe         - Webhook Stripe
GET    /api/payments/history        - Historique paiements
```

**Flux de paiement :**
```
1. Frontend crée PaymentIntent
2. Client entre les infos de paiement
3. Frontend confirme le paiement
4. Stripe envoie webhook au backend
5. Backend met à jour la commande
6. Frontend affiche la confirmation
```

---

### 5️⃣ Gestion des commandes

**Points d'apprentissage :**
- Création de commandes
- Suivi du statut
- Historique utilisateur
- Annulations et retours

**Endpoints:**
```
POST   /api/orders                 - Créer une commande
GET    /api/orders                 - Mes commandes
GET    /api/orders/:id             - Détails commande
PUT    /api/orders/:id             - Modifier statut
DELETE /api/orders/:id             - Annuler commande
POST   /api/orders/:id/return      - Demander retour
```

**États d'une commande :**
```
pending       → En attente de paiement
paid          → Paiement confirmé
processing    → En préparation
shipped       → Expédiée
delivered     → Livrée
cancelled     → Annulée
returned      → Retournée
```

---

### 6️⃣ Système d'avis et commentaires

**Points d'apprentissage :**
- Validation des données utilisateur
- Modération du contenu
- Calcul des moyennes
- Affichage filtré

**Endpoints:**
```
POST   /api/products/:id/reviews   - Ajouter un avis
GET    /api/products/:id/reviews   - Récupérer avis
PUT    /api/reviews/:id            - Modifier avis
DELETE /api/reviews/:id            - Supprimer avis
POST   /api/reviews/:id/approve    - Approuver (admin)
```

---

### 7️⃣ Gestion d'inventaire

**Points d'apprentissage :**
- Suivi des stocks
- Décrémenter après achat
- Alertes de stock faible
- Réservations (optionnel)

**Endpoints:**
```
GET    /api/inventory              - État du stock
PUT    /api/inventory/:productId   - Mise à jour stock
GET    /api/inventory/low-stock    - Produits en stock faible
POST   /api/inventory/restock      - Réapprovisionner
```

---

### 8️⃣ Tableau de bord administrateur

**Points d'apprentissage :**
- Gestion CRUD complète
- Statistiques et graphiques
- Rapports d'activité
- Autorisation role-based

**Endpoints:**
```
GET    /api/admin/stats            - Statistiques
GET    /api/admin/sales-report     - Rapport ventes
GET    /api/admin/users            - Gestion utilisateurs
POST   /api/admin/products         - Créer produit
PUT    /api/admin/orders/:id       - Modifier commande
DELETE /api/admin/users/:id        - Supprimer utilisateur
```

---

## 🔐 Variables d'environnement

### Backend `.env`
```env
# Serveur
PORT=5000
NODE_ENV=development

# Base de données MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ecommerce

# JWT et sécurité
JWT_SECRET=your_super_secret_key_min_32_characters_long
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=another_secret_key
REFRESH_TOKEN_EXPIRE=30d

# Stripe
STRIPE_PUBLIC_KEY=pk_test_51234567890
STRIPE_SECRET_KEY=sk_test_51234567890
STRIPE_WEBHOOK_SECRET=whsec_test_1234567890

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@ecommerce.com

# CORS et sécurité
CORS_ORIGIN=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com

# AWS S3 (optionnel)
AWS_BUCKET_NAME=your-bucket-name
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

# Rate limiting
RATE_LIMIT_WINDOW_MS=15000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=debug
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_51234567890
REACT_APP_ENVIRONMENT=development
REACT_APP_VERSION=1.0.0
```

---

## 📡 API Documentation

### Format des réponses

**Succès (200-201):**
```json
{
  "success": true,
  "data": { /* données */ },
  "message": "Operation completed successfully"
}
```

**Erreur (400-500):**
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

### Authentification
Tous les endpoints protégés nécessitent le header:
```
Authorization: Bearer <token>
```

### Pagination
```
GET /api/products?page=1&limit=20&sort=-createdAt
```

Réponse paginée:
```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## 🚀 Roadmap de développement

### Phase 1: MVP (Minimum Viable Product)
- [x] Authentification basique
- [x] Listing produits
- [x] Panier simple
- [x] Paiement Stripe basique
- [x] Commandes simples

### Phase 2: Features essentielles
- [ ] Avis et commentaires
- [ ] Filtrage avancé
- [ ] Historique commandes
- [ ] Profil utilisateur
- [ ] Admin dashboard basique

### Phase 3: Optimisation
- [ ] Performance (caching, CDN)
- [ ] SEO optimization
- [ ] Mobile responsive perfection
- [ ] Tests unitaires et E2E
- [ ] Documentation complète

### Phase 4: Features avancées
- [ ] Recommandations (ML)
- [ ] Wishlist / Favoris
- [ ] Comparaison produits
- [ ] Coupons et promotions
- [ ] Chat support en temps réel
- [ ] Analytics avancés

### Phase 5: Scaling
- [ ] Microservices
- [ ] Queue système (Bull, RabbitMQ)
- [ ] Cache distribué (Redis)
- [ ] CDN global
- [ ] Multi-devise
- [ ] Multilingue

---

## 📚 Ressources d'apprentissage

### Documentation officielle
- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Stripe Docs](https://stripe.com/docs)
- [JWT Introduction](https://jwt.io/)

### Tutoriels recommandés
- RESTful API Design Best Practices
- JWT Authentication in Node.js
- React Hooks Deep Dive
- MongoDB Schema Design
- Stripe Payment Integration

### Outils utiles
- Postman pour tester les APIs
- MongoDB Compass pour visualiser la BD
- React DevTools pour déboguer React
- Redux DevTools (si utilisé)
- Stripe Dashboard pour les tests

---

## 🐛 Dépannage courant

### Problème: Erreur CORS
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Vérifiez `CORS_ORIGIN` dans le `.env` backend

### Problème: Token JWT expiré
```
401 Unauthorized
```
**Solution:** Implémentez un refresh token ou redemander la connexion

### Problème: Stripe webhook non reçu
**Solution:** Utilisez `stripe listen --forward-to localhost:5000/webhooks/stripe`

### Problème: Images ne s'affichent pas
**Solution:** Vérifiez les chemins relatifs vs absolus et le CORS pour les images

---

## 📝 Checklist de développement

Utilisez cette checklist pour tracker votre progression:

### Authentification
- [ ] Registration fonctionnelle
- [ ] Login avec JWT
- [ ] Logout
- [ ] Session persistante
- [ ] Refresh token

### Produits
- [ ] CRUD complet
- [ ] Recherche
- [ ] Filtrage par catégorie
- [ ] Tri
- [ ] Pagination
- [ ] Images responsive

### Panier
- [ ] Ajouter/supprimer items
- [ ] Modifier quantités
- [ ] Calcul total
- [ ] Persistance
- [ ] Validation stock

### Paiement
- [ ] Formulaire paiement Stripe
- [ ] Création PaymentIntent
- [ ] Gestion erreurs
- [ ] Webhooks reçus
- [ ] Email confirmation

### Admin
- [ ] Dashboard accès
- [ ] CRUD produits
- [ ] Gestion commandes
- [ ] Statistiques
- [ ] Utilisateurs

---

## 🎓 Compétences et Technologies Apprises

Ce projet permet de développer des compétences complètes en **développement Full-Stack**, en couvrant le frontend, le backend, la gestion des données et l'intégration de services externes.

---

# 💻 Développement Frontend

### Technologies utilisées

* React
* React Router
* Context API / Redux
* Tailwind CSS ou Material UI
* Axios
* React Hook Form

### Compétences acquises

* Création d'interfaces utilisateur modernes et responsives
* Architecture d'applications React
* Gestion d'état global
* Création de composants réutilisables
* Gestion des formulaires et validation
* Intégration d'API REST
* Routing et navigation entre pages
* Optimisation des performances (lazy loading, caching)

---

# ⚙️ Développement Backend

### Technologies utilisées

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv

### Compétences acquises

* Conception et développement d'API REST
* Architecture backend modulaire
* Gestion des routes et des contrôleurs
* Authentification sécurisée avec JWT
* Hachage des mots de passe
* Gestion des middlewares
* Validation et traitement des données
* Gestion des erreurs serveur

---

# 🗄️ Gestion des Bases de Données

### Technologies utilisées

* MongoDB
* Mongoose ODM

### Compétences acquises

* Conception de schémas de base de données
* Relations entre collections
* Requêtes et filtrage de données
* Pagination et tri
* Optimisation des performances des requêtes
* Gestion des transactions de données

---

# 💳 Intégration de Paiement

### Technologies utilisées

* Stripe API
* Stripe.js
* Stripe Webhooks

### Compétences acquises

* Intégration de paiements sécurisés
* Gestion des transactions
* Gestion des erreurs de paiement
* Confirmation de paiement
* Traitement des événements Stripe

---

# 🔐 Sécurité Web

### Compétences acquises

* Authentification et autorisation des utilisateurs
* Protection des routes privées
* Gestion sécurisée des tokens JWT
* Validation et sanitisation des données
* Configuration CORS
* Gestion des variables d'environnement

---

# 📡 Communication Frontend ↔ Backend

### Compétences acquises

* Requêtes HTTP (GET, POST, PUT, DELETE)
* Consommation d'API REST
* Gestion des réponses et erreurs API
* Structuration des données JSON
* Gestion asynchrone avec async/await

---

# 🏗️ Architecture Logicielle

### Compétences acquises

* Architecture Full-Stack
* Organisation modulaire du code
* Séparation des responsabilités (MVC)
* Structure de projet scalable
* Bonne organisation des dossiers

---

# 🧪 Outils et Environnement de Développement

### Outils utilisés

* Git
* GitHub
* Postman
* MongoDB Compass
* Stripe Dashboard

### Compétences acquises

* Gestion de version avec Git
* Test d'API avec Postman
* Débogage d'applications
* Gestion de projet logiciel
* Documentation technique

---

# 🚀 Compétences Globales Développées

* Développement d'une application web complète
* Compréhension du fonctionnement d'une plateforme e-commerce
* Conception d'API sécurisées
* Gestion d'un projet full-stack de bout en bout
* Intégration de services externes
* Déploiement d'une application web moderne


## 📞 Support et contribuer

Pour les questions ou contributions:
1. Créez une issue sur GitHub
2. Proposez une PR avec vos améliorations
3. Consultez la documentation et les ressources

---

