import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Heart, Star, ChevronLeft, ChevronRight, Menu, X, Minus, Plus, Trash2, Check } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Obsidian Timepiece",
    price: 2499,
    originalPrice: 3299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&crop=center",
    category: "Luxury Watches",
    rating: 5,
    reviews: 127,
    badge: "Limited Edition",
    description: "Crafted from premium materials with Swiss movement.",
    inStock: 5
  },
  {
    id: 2,
    name: "Velvet Noir Handbag",
    price: 899,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop&crop=center",
    category: "Premium Bags",
    rating: 4.8,
    reviews: 89,
    badge: "Bestseller",
    description: "Luxurious Italian leather with gold-plated hardware.",
    inStock: 12
  },
  {
    id: 3,
    name: "Crystal Aura Necklace",
    price: 1599,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center",
    category: "Fine Jewelry",
    rating: 4.9,
    reviews: 203,
    badge: "Exclusive",
    description: "Hand-selected crystals set in 18k gold.",
    inStock: 3
  },
  {
    id: 4,
    name: "Midnight Leather Jacket",
    price: 749,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&crop=center",
    category: "Designer Fashion",
    rating: 4.7,
    reviews: 156,
    badge: "New Arrival",
    description: "Premium lamb leather with custom tailoring.",
    inStock: 8
  },
  {
    id: 5,
    name: "Platinum Cufflinks",
    price: 449,
    originalPrice: 599,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop&crop=center",
    category: "Luxury Accessories",
    rating: 4.6,
    reviews: 67,
    badge: "",
    description: "Solid platinum with diamond accents.",
    inStock: 15
  },
  {
    id: 6,
    name: "Sapphire Evening Dress",
    price: 1299,
    originalPrice: 1899,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop&crop=center",
    category: "Designer Fashion",
    rating: 5,
    reviews: 94,
    badge: "Trending",
    description: "Couture silk with hand-sewn embellishments.",
    inStock: 4
  }
];

const categories = ["All", "Luxury Watches", "Premium Bags", "Fine Jewelry", "Designer Fashion", "Luxury Accessories"];

export default function ExclusiveEcommerce() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [emailSubscription, setEmailSubscription] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState("");
  const [notification, setNotification] = useState("");

  const featuredProducts = products.slice(0, 3);

  const filteredProducts = products.filter(product => 
    (selectedCategory === "All" || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(prev => prev.map(item => 
        item.id === product.id 
          ? { ...item, quantity: Math.min(item.quantity + 1, product.inStock) }
          : item
      ));
    } else {
      setCart(prev => [...prev, { ...product, quantity: 1 }]);
    }
    showNotification(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    
    const product = products.find(p => p.id === productId);
    setCart(prev => prev.map(item => 
      item.id === productId 
        ? { ...item, quantity: Math.min(Math.max(1, newQuantity), product.inStock) }
        : item
    ));
  };

  const toggleWishlist = (product) => {
    const isInWishlist = wishlist.find(item => item.id === product.id);
    if (isInWishlist) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
      showNotification(`${product.name} removed from wishlist`);
    } else {
      setWishlist(prev => [...prev, product]);
      showNotification(`${product.name} added to wishlist!`);
    }
  };

  const clearCart = () => {
    setCart([]);
    showNotification("Cart cleared!");
  };

  const clearWishlist = () => {
    setWishlist([]);
    showNotification("Wishlist cleared!");
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleSubscription = (e) => {
    e.preventDefault();
    if (emailSubscription.includes('@')) {
      setSubscriptionStatus("success");
      showNotification("Successfully subscribed to newsletter!");
      setEmailSubscription("");
    } else {
      setSubscriptionStatus("error");
      showNotification("Please enter a valid email address");
    }
    setTimeout(() => setSubscriptionStatus(""), 3000);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  // Close modals when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showCart && !event.target.closest('.cart-modal')) {
        setShowCart(false);
      }
      if (showWishlist && !event.target.closest('.wishlist-modal')) {
        setShowWishlist(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showCart, showWishlist]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 z-[60] bg-green-600 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-2 transition-all duration-300 transform animate-pulse">
          <Check className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent cursor-pointer" 
                  onClick={() => {setSelectedCategory("All"); setSearchQuery("");}}>
                LUXE
              </h1>
              <nav className="hidden md:flex space-x-8">
                <button onClick={() => setSelectedCategory("All")} className="text-gray-300 hover:text-amber-400 transition-colors duration-300">Collections</button>
                <button onClick={() => setSelectedCategory("Designer Fashion")} className="text-gray-300 hover:text-amber-400 transition-colors duration-300">New Arrivals</button>
                <button onClick={() => setSelectedCategory("Fine Jewelry")} className="text-gray-300 hover:text-amber-400 transition-colors duration-300">Exclusive</button>
                <button onClick={() => showNotification("About page coming soon!")} className="text-gray-300 hover:text-amber-400 transition-colors duration-300">About</button>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative hidden lg:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search luxury items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors duration-300 w-64"
                />
              </div>
              
              <button onClick={() => showNotification("User profile coming soon!")} className="p-2 hover:bg-gray-800 rounded-full transition-colors duration-300">
                <User className="w-5 h-5" />
              </button>
              
              <button 
                onClick={() => setShowWishlist(!showWishlist)}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors duration-300 relative"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => setShowCart(!showCart)}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors duration-300 relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-gray-800 rounded-full transition-colors duration-300"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
              <nav className="flex flex-col space-y-4">
                <button onClick={() => {setSelectedCategory("All"); setMobileMenuOpen(false);}} className="text-left text-gray-300 hover:text-amber-400 transition-colors duration-300">Collections</button>
                <button onClick={() => {setSelectedCategory("Designer Fashion"); setMobileMenuOpen(false);}} className="text-left text-gray-300 hover:text-amber-400 transition-colors duration-300">New Arrivals</button>
                <button onClick={() => {setSelectedCategory("Fine Jewelry"); setMobileMenuOpen(false);}} className="text-left text-gray-300 hover:text-amber-400 transition-colors duration-300">Exclusive</button>
                <button onClick={() => {showNotification("About page coming soon!"); setMobileMenuOpen(false);}} className="text-left text-gray-300 hover:text-amber-400 transition-colors duration-300">About</button>
              </nav>
              <div className="mt-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search luxury items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="cart-modal bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-400">Shopping Cart ({getCartItemsCount()})</h2>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-800 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {cart.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 bg-gray-800 p-4 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-amber-400">${item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-700 rounded"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="mx-2 min-w-[2rem] text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-700 rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 hover:bg-red-600 rounded ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold">Total: ${getCartTotal().toLocaleString()}</span>
                    <button onClick={clearCart} className="text-red-400 hover:text-red-300">Clear Cart</button>
                  </div>
                  <button 
                    onClick={() => showNotification("Checkout functionality coming soon!")}
                    className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-black font-semibold py-3 rounded-full transition-all duration-300"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {showWishlist && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="wishlist-modal bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-400">Wishlist ({wishlist.length})</h2>
              <button onClick={() => setShowWishlist(false)} className="p-2 hover:bg-gray-800 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {wishlist.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Your wishlist is empty</p>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 mb-6">
                  {wishlist.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 bg-gray-800 p-4 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-amber-400">${item.price.toLocaleString()}</p>
                        <p className="text-sm text-gray-400">{item.category}</p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button 
                          onClick={() => addToCart(item)}
                          className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                        >
                          Add to Cart
                        </button>
                        <button 
                          onClick={() => toggleWishlist(item)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between">
                    <button onClick={clearWishlist} className="text-red-400 hover:text-red-300">Clear Wishlist</button>
                    <button 
                      onClick={() => {
                        wishlist.forEach(item => addToCart(item));
                        showNotification("All items added to cart!");
                      }}
                      className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-black font-semibold px-6 py-2 rounded-full transition-all duration-300"
                    >
                      Add All to Cart
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero Carousel */}
      <section className="relative h-96 md:h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent z-10"></div>
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide ? 'transform translate-x-0' : 
              index < currentSlide ? 'transform -translate-x-full' : 'transform translate-x-full'
            }`}
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${product.image})` }}
            ></div>
          </div>
        ))}
        
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-4xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Exclusive Luxury
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Discover our curated collection of the world's finest luxury goods, crafted for the discerning few.
            </p>
            <button 
              onClick={() => {setSelectedCategory("All"); document.querySelector('.category-section').scrollIntoView({behavior: 'smooth'});}}
              className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 px-8 py-4 rounded-full font-semibold text-black transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Explore Collection
            </button>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {featuredProducts.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentSlide ? 'bg-amber-400' : 'bg-gray-600 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-section py-12 px-6">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 transform hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {product.badge}
                    </span>
                  )}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                      wishlist.find(item => item.id === product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-black/50 text-gray-300 hover:bg-black/70 hover:text-red-400'
                    }`}
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  {product.inStock <= 5 && (
                    <span className="absolute bottom-4 left-4 bg-red-600 text-white px-2 py-1 rounded text-sm">
                      Only {product.inStock} left!
                    </span>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-400">{product.category}</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-amber-400 fill-current" />
                      <span className="text-sm text-gray-300">{product.rating}</span>
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-amber-400 transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  <p className="text-sm text-gray-400 mb-3">{product.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl font-bold text-amber-400">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.inStock === 0}
                    className={`w-full font-semibold py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg ${
                      product.inStock === 0 
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-black'
                    }`}
                  >
                    {product.inStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-400">No products found matching your criteria.</p>
              <button 
                onClick={() => {setSearchQuery(""); setSelectedCategory("All");}}
                className="mt-4 text-amber-400 hover:text-amber-300 underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 bg-gradient-to-r from-gray-900 to-black">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
            Stay Exclusive
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Be the first to know about new arrivals, exclusive collections, and private sales.
          </p>
          <form onSubmit={handleSubscription} className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={emailSubscription}
              onChange={(e) => setEmailSubscription(e.target.value)}
              required
              className={`flex-1 px-6 py-3 bg-gray-800 border rounded-full text-white placeholder-gray-400 focus:outline-none transition-colors duration-300 ${
                subscriptionStatus === "success" ? "border-green-500" : 
                subscriptionStatus === "error" ? "border-red-500" : 
                "border-gray-700 focus:border-amber-400"
              }`}
            />
            <button 
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 px-8 py-3 rounded-full font-semibold text-black transition-all duration-300 disabled:opacity-50"
              disabled={subscriptionStatus === "success"}
            >
              {subscriptionStatus === "success" ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
          {subscriptionStatus === "success" && (
            <p className="text-green-400 mt-4 text-sm">Thank you for subscribing to our exclusive updates!</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-6 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
                LUXE
              </h4>
              <p className="text-gray-400 text-sm mb-4">
                Curating the world's finest luxury goods for the most discerning clientele.
              </p>
              <div className="flex space-x-4">
                <button onClick={() => showNotification("Social media links coming soon!")} className="text-gray-400 hover:text-amber-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
                <button onClick={() => showNotification("Social media links coming soon!")} className="text-gray-400 hover:text-amber-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4 text-white">Collections</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => setSelectedCategory("Luxury Watches")} className="hover:text-amber-400 transition-colors text-left">Watches</button></li>
                <li><button onClick={() => setSelectedCategory("Fine Jewelry")} className="hover:text-amber-400 transition-colors text-left">Jewelry</button></li>
                <li><button onClick={() => setSelectedCategory("Designer Fashion")} className="hover:text-amber-400 transition-colors text-left">Fashion</button></li>
                <li><button onClick={() => setSelectedCategory("Luxury Accessories")} className="hover:text-amber-400 transition-colors text-left">Accessories</button></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4 text-white">Customer Care</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => showNotification("Contact support: support@luxe.com")} className="hover:text-amber-400 transition-colors text-left">Contact Us</button></li>
                <li><button onClick={() => showNotification("Size guide coming soon!")} className="hover:text-amber-400 transition-colors text-left">Size Guide</button></li>
                <li><button onClick={() => showNotification("30-day return policy available")} className="hover:text-amber-400 transition-colors text-left">Returns</button></li>
                <li><button onClick={() => showNotification("Free worldwide shipping on orders over $500")} className="hover:text-amber-400 transition-colors text-left">Shipping</button></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4 text-white">Quick Stats</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Items in catalog: {products.length}</p>
                <p>Cart items: {getCartItemsCount()}</p>
                <p>Wishlist items: {wishlist.length}</p>
                <p>Total cart value: ${getCartTotal().toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 LUXE. All rights reserved. Crafted for excellence.</p>
            <div className="mt-2 flex justify-center space-x-4">
              <button onClick={() => showNotification("Privacy policy coming soon!")} className="hover:text-amber-400 transition-colors">Privacy Policy</button>
              <button onClick={() => showNotification("Terms of service coming soon!")} className="hover:text-amber-400 transition-colors">Terms of Service</button>
              <button onClick={() => showNotification("FAQ section coming soon!")} className="hover:text-amber-400 transition-colors">FAQ</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}