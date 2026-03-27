import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Star, Truck, RotateCw, Shield } from 'lucide-react';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Produits d'exemple pour la maquette
  const newProducts = [
    {
      id: 1,
      name: 'Smartphone Pro X',
      price: 899,
      rating: 4.5,
      reviews: 128,
      image: '📱',
      badge: 'Nouveau'
    },
    {
      id: 2,
      name: 'Casque Audio Premium',
      price: 199,
      rating: 4.8,
      reviews: 245,
      image: '🎧',
      badge: 'Tendance'
    },
    {
      id: 3,
      name: 'Montre Connectée',
      price: 299,
      rating: 4.3,
      reviews: 89,
      image: '⌚',
      badge: null
    },
    {
      id: 4,
      name: 'Caméra Digitale',
      price: 549,
      rating: 4.7,
      reviews: 156,
      image: '📷',
      badge: 'Populaire'
    }
  ];

  const bestSellers = [
    {
      id: 5,
      name: 'Batterie Externe 20000mAh',
      price: 45,
      rating: 4.6,
      reviews: 512,
      image: '🔋',
      discount: '15%'
    },
    {
      id: 6,
      name: 'Câble USB-C 3m',
      price: 15,
      rating: 4.4,
      reviews: 324,
      image: '🔌',
      discount: null
    },
    {
      id: 7,
      name: 'Protecteur Écran Verre',
      price: 12,
      rating: 4.7,
      reviews: 680,
      image: '🛡️',
      discount: '10%'
    },
    {
      id: 8,
      name: 'Adaptateur Multi-Port',
      price: 35,
      rating: 4.5,
      reviews: 198,
      image: '🔗',
      discount: null
    }
  ];

  const categories = [
    { name: 'Électronique', icon: '📱', count: 1250 },
    { name: 'Accessoires', icon: '🎧', count: 890 },
    { name: 'Mode', icon: '👕', count: 2340 },
    { name: 'Maison', icon: '🏠', count: 1560 },
    { name: 'Beauté', icon: '💄', count: 780 },
    { name: 'Sports', icon: '⚽', count: 645 }
  ];

  const features = [
    {
      icon: <Truck className="w-6 h-6 text-blue-600" />,
      title: 'Livraison Gratuite',
      description: 'Pour les commandes de plus de 50€'
    },
    {
      icon: <RotateCw className="w-6 h-6 text-blue-600" />,
      title: 'Retour Facile',
      description: '30 jours pour changer d\'avis'
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      title: 'Sécurisé',
      description: 'Paiement 100% sécurisé'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Recherche:', searchQuery);
    // Rediriger vers la page de recherche
  };

  const ProductCard = ({ product, discount }) => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative bg-gray-100 h-48 flex items-center justify-center text-6xl">
        {product.image}
        {product.badge && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            -{discount}
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-2">
            ({product.reviews})
          </span>
        </div>

        {/* Prix */}
        <div className="mb-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>
        </div>

        {/* Bouton */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300">
          <ShoppingCart size={16} />
          Ajouter
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              🛍️ ShopHub
            </Link>

            {/* Barre de recherche */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 mx-8 max-w-md"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Rechercher des produits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 h-full px-4 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Connexion
              </Link>
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-blue-600"
              >
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Barre de recherche mobile */}
      <div className="md:hidden bg-white px-4 py-3 border-b">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
          />
          <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded-lg">
            <Search size={18} />
          </button>
        </form>
      </div>

      {/* Bannière Principale */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Découvrez nos meilleurs produits
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-6">
                Profitez des meilleurs prix sur l'électronique et les accessoires
              </p>
              <div className="flex gap-4">
                <Link
                  to="/products"
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Voir tous les produits
                </Link>
                <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  En savoir plus
                </button>
              </div>
            </div>
            <div className="text-6xl md:text-8xl text-center opacity-80">
              🎉
            </div>
          </div>
        </div>
      </div>

      {/* Catégories */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Parcourir par catégorie
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/products?category=${category.name}`}
                className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-lg text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-600">
                  {category.count} produits
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Produits Nouveaux */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              ✨ Nouveaux produits
            </h2>
            <Link
              to="/products?sort=new"
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              Voir tous →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Produits Best-sellers */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              🔥 Meilleures ventes
            </h2>
            <Link
              to="/products?sort=best-seller"
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              Voir tous →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                discount={product.discount}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Recevez nos meilleures offres
          </h2>
          <p className="text-blue-100 mb-6 max-w-lg mx-auto">
            Abonnez-vous à notre newsletter et recevez 10% de réduction sur votre première commande
          </p>
          <form className="flex max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              S'abonner
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">À propos</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Qui sommes-nous</a></li>
                <li><a href="#" className="hover:text-white">Nos magasins</a></li>
                <li><a href="#" className="hover:text-white">Carrières</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Légal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Conditions d'utilisation</a></li>
                <li><a href="#" className="hover:text-white">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-white">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Suivez-nous</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-white">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2024 ShopHub. Tous droits réservés.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span>💳</span>
              <span>🏦</span>
              <span>🔒</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
