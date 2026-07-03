import React, { useState, useMemo } from 'react';
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  ChevronRight,
  Star,
  Heart,



  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Filter
} from 'lucide-react';

// Mock product data categorized for a tack shop
const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Leather Dressage Saddle',
    category: 'Saddles',
    price: 1850.00,
    rating: 4.8,
    reviews: 24,
    image: 'https://images.unsplash.com/photo-1598532454641-657158092777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Handcrafted premium leather dressage saddle offering deep seating and optimal leg support.',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Anatomical Bridle with Flash',
    category: 'Bridles',
    price: 195.50,
    rating: 4.5,
    reviews: 18,
    image: 'https://images.unsplash.com/photo-1597848496464-6725225c5034?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Designed for comfort, this bridle relieves pressure points on the horse\'s poll and facial nerves.'
  },
  {
    id: 3,
    name: 'Quilted All-Purpose Saddle Pad',
    category: 'Accessories',
    price: 45.00,
    rating: 4.2,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Breathable, moisture-wicking saddle pad available in classic navy with silver piping.'
  },
  {
    id: 4,
    name: 'Fleece Lined Brushing Boots (Set of 2)',
    category: 'Protection',
    price: 65.00,
    rating: 4.9,
    reviews: 12,
    image: 'https://images.unsplash.com/photo-1599300326090-f94d930f78cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Durable protection with soft fleece lining to prevent rubbing and provide impact absorption.',
    badge: 'New Arrival'
  },
  {
    id: 5,
    name: 'Adjustable Training Surcingle',
    category: 'Training',
    price: 85.00,
    rating: 4.0,
    reviews: 8,
    image: 'https://images.unsplash.com/photo-1566847424683-0598822557e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Heavy-duty nylon surcingle with multiple D-rings for versatile training options.'
  },
  {
    id: 6,
    name: 'Crystal Browband',
    category: 'Bridles',
    price: 75.00,
    rating: 4.7,
    reviews: 31,
    image: 'https://images.unsplash.com/photo-1621689255628-98e82df4b7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Add some sparkle to your ride with this elegant wave-shaped crystal browband.'
  },
  {
    id: 7,
    name: 'Jumping Saddle Close Contact',
    category: 'Saddles',
    price: 1600.00,
    rating: 4.6,
    reviews: 15,
    image: 'https://images.unsplash.com/photo-1598532454641-657158092777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Reusing saddle image for mock
    description: 'Forward flap design for optimal balance over fences. Premium French calfskin.'
  },
  {
    id: 8,
    name: 'Heavyweight Turnout Blanket',
    category: 'Apparel',
    price: 220.00,
    rating: 4.8,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Reusing pad image for mock
    description: 'Waterproof and breathable 1200D ripstop outer with 300g fill for cold winter days.'
  }
];

const CATEGORIES = ['All', 'Saddles', 'Bridles', 'Protection', 'Accessories', 'Training', 'Apparel'];

// Sub-component for individual product cards
const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden group hover:shadow-md transition-shadow duration-300">
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.badge}
          </span>
        )}
        <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-stone-500 hover:text-red-500 transition-colors">
          <Heart size={20} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-sm text-stone-500 mb-1">{product.category}</p>
            <h3 className="text-lg font-semibold text-stone-900 leading-tight">{product.name}</h3>
          </div>
        </div>
        <div className="flex items-center mb-4">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-sm text-stone-500 ml-2">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-stone-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-stone-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-stone-800 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const SideNavDrawer = ({ isOpen, onClose }) => {
  const [shopExpanded, setShopExpanded] = useState(false);
  const [brandsExpanded, setBrandsExpanded] = useState(false);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`fixed inset-y-0 left-0 w-full sm:w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <span className="font-serif font-bold text-xl tracking-tight text-stone-900">
            Menu
          </span>
          <button onClick={onClose} className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1">
            <div>
              <button
                onClick={() => setShopExpanded(!shopExpanded)}
                className="w-full flex items-center justify-between px-6 py-3 text-stone-700 hover:bg-stone-50 font-medium transition-colors"
              >
                Shop
                {shopExpanded ? <ChevronUp size={20} className="text-stone-400" /> : <ChevronDown size={20} className="text-stone-400" />}
              </button>
              {shopExpanded && (
                <div className="px-6 py-2 bg-stone-50 space-y-3 text-stone-600 border-y border-stone-100">
                  <a href="#" className="block hover:text-amber-700 transition-colors">Saddles</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Bridles</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Protection</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Accessories</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Training</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Apparel</a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setBrandsExpanded(!brandsExpanded)}
                className="w-full flex items-center justify-between px-6 py-3 text-stone-700 hover:bg-stone-50 font-medium transition-colors"
              >
                Brands
                {brandsExpanded ? <ChevronUp size={20} className="text-stone-400" /> : <ChevronDown size={20} className="text-stone-400" />}
              </button>
              {brandsExpanded && (
                <div className="px-6 py-2 bg-stone-50 space-y-3 text-stone-600 border-y border-stone-100">
                  <a href="#" className="block hover:text-amber-700 transition-colors">Prestige Italia</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Schockemöhle</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">Horseware</a>
                  <a href="#" className="block hover:text-amber-700 transition-colors">LeMieux</a>
                </div>
              )}
            </div>

            <a href="#" className="block px-6 py-3 text-stone-700 hover:bg-stone-50 font-medium transition-colors">About Us</a>
            <a href="#" className="block px-6 py-3 text-stone-700 hover:bg-stone-50 font-medium transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </>
  );
};

// Sub-component for the slide-out shopping cart
const CartDrawer = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-stone-900 flex items-center">
            <ShoppingCart className="mr-2" /> Your Cart
          </h2>
          <button onClick={onClose} className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-500 space-y-4">
              <ShoppingCart size={48} className="text-stone-300" />
              <p>Your tack box is empty.</p>
              <button onClick={onClose} className="text-amber-700 font-medium hover:underline">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg border border-stone-200" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-stone-900 line-clamp-2">{item.name}</h4>
                    <p className="text-sm text-stone-500 mt-1">${item.price.toFixed(2)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-stone-300 rounded-md">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-stone-500 hover:text-stone-900 hover:bg-stone-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-stone-500 hover:text-stone-900 hover:bg-stone-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-stone-200 p-6 bg-stone-50">
            <div className="space-y-3 mb-6 text-sm text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-stone-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping {subtotal > 150 && <span className="text-green-600 text-xs">(Free over $150)</span>}</span>
                <span className="font-medium text-stone-900">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-stone-200 pt-3 flex justify-between text-base font-bold text-stone-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-amber-700 text-white py-3 rounded-xl font-semibold hover:bg-amber-800 transition-colors shadow-sm"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Derived state for filtered products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Cart actions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Auto-open cart to show feedback
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setCartItems([]);
    setTimeout(() => {
      setCheckoutComplete(false);
      setIsCartOpen(false);
    }, 3000); // Reset after 3 seconds
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-200">

      {/* Navigation */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Menu Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSideMenuOpen(true)}
                className="p-2 -ml-2 text-stone-600 hover:text-amber-700 transition-colors"
              >
                <Menu size={24} />
              </button>
              <a href="#" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center transform rotate-3">
                   {/* Simplified Horseshoe Logo using a div shape */}
                  <div className="w-6 h-6 border-4 border-b-0 border-white rounded-t-full relative">
                    <div className="absolute -bottom-1 -left-2 w-2 h-2 bg-white rounded-sm"></div>
                    <div className="absolute -bottom-1 -right-2 w-2 h-2 bg-white rounded-sm"></div>
                  </div>
                </div>
                <span className="font-serif font-bold text-2xl tracking-tight text-stone-900 hidden sm:block">
                  Equine<span className="text-amber-700">Elegance</span>
                </span>
              </a>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-5">
              <div className="hidden sm:block relative">
                <input
                  type="text"
                  placeholder="Search tack..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-stone-100 border-transparent rounded-full text-sm focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all w-48 lg:w-64"
                />
                <Search className="absolute left-3 top-2.5 text-stone-400" size={18} />
              </div>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-stone-600 hover:text-amber-700 transition-colors"
              >
                <ShoppingCart size={24} />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-amber-600 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search - Visible only on small screens */}
        <div className="sm:hidden px-4 pb-4">
           <div className="relative">
                <input
                  type="text"
                  placeholder="Search tack..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-100 border-transparent rounded-lg text-sm focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all"
                />
                <Search className="absolute left-3 top-3.5 text-stone-400" size={18} />
              </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-stone-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Horse and rider in beautiful tack"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/70 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-start">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-4">Premium Equestrian Gear</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white max-w-2xl leading-tight mb-6">
            Elevate Your Ride with Quality Tack.
          </h1>
          <p className="text-lg text-stone-300 max-w-xl mb-10">
            From meticulously crafted saddles to everyday grooming essentials, we provide everything you and your equine partner need for peak performance.
          </p>
          <div className="flex gap-4">
            <button className="bg-amber-700 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-medium text-lg transition-colors flex items-center shadow-lg shadow-amber-900/20">
              Shop Collection <ChevronRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-2">Our Collection</h2>
            <p className="text-stone-500">Discover handpicked, high-quality gear for every discipline.</p>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="lg:hidden flex items-center justify-center gap-2 bg-white border border-stone-200 px-4 py-2 rounded-lg text-stone-700 font-medium hover:bg-stone-50 transition-colors w-full md:w-auto"
          >
            <Filter size={18} />
            {isMobileFilterOpen ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Collapsible Categories */}
          <aside className={`w-full lg:w-64 shrink-0 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden sticky top-28 z-20">
              <button
                onClick={() => setIsCategoriesExpanded(!isCategoriesExpanded)}
                className="w-full flex items-center justify-between p-4 bg-stone-50 border-b border-stone-200 text-stone-900 hover:bg-stone-100 transition-colors"
              >
                <span className="font-serif font-bold text-lg">Categories</span>
                {isCategoriesExpanded ? <ChevronUp size={20} className="text-stone-500" /> : <ChevronDown size={20} className="text-stone-500" />}
              </button>

              {isCategoriesExpanded && (
                <div className="p-3 flex flex-col space-y-1">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        if(window.innerWidth < 1024) setIsMobileFilterOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${
                        activeCategory === category
                          ? 'bg-stone-900 text-white'
                          : 'bg-transparent text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      {category}
                      {activeCategory === category && <ChevronRight size={16} className="opacity-70" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-stone-300">
                <h3 className="text-xl font-medium text-stone-900 mb-2">No products found</h3>
                <p className="text-stone-500">Try adjusting your search or category filter.</p>
                <button
                  onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
                  className="mt-4 text-amber-700 font-medium hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Features Banner */}
      <div className="bg-stone-900 text-stone-300 py-12 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-stone-800">
            <div className="p-4">
              <h4 className="text-white font-serif font-bold text-lg mb-2">Free Shipping</h4>
              <p className="text-sm">On all orders over $150 within the continental US.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-serif font-bold text-lg mb-2">Expert Fitting</h4>
              <p className="text-sm">Virtual saddle fitting consultations available by appointment.</p>
            </div>
            <div className="p-4">
              <h4 className="text-white font-serif font-bold text-lg mb-2">30-Day Returns</h4>
              <p className="text-sm">Not quite right? Return unused tack within 30 days.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-stone-50 pt-16 pb-8 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <span className="font-serif font-bold text-xl tracking-tight text-stone-900 block mb-4">
                Equine<span className="text-amber-700">Elegance</span>
              </span>
              <p className="text-stone-500 text-sm leading-relaxed mb-6">
                Your premier destination for high-quality equestrian equipment. Dedicated to the comfort and performance of horse and rider.
              </p>
              <div className="flex space-x-4 text-stone-400">
                <a href="#" className="hover:text-amber-700 transition-colors">Facebook</a>
                <a href="#" className="hover:text-amber-700 transition-colors">Instagram</a>
                <a href="#" className="hover:text-amber-700 transition-colors">Twitter</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-stone-900 mb-4">Shop</h4>
              <ul className="space-y-3 text-sm text-stone-600">
                <li><a href="#" className="hover:text-amber-700">Saddles</a></li>
                <li><a href="#" className="hover:text-amber-700">Bridles & Bits</a></li>
                <li><a href="#" className="hover:text-amber-700">Horse Clothing</a></li>
                <li><a href="#" className="hover:text-amber-700">Grooming</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-stone-900 mb-4">Customer Care</h4>
              <ul className="space-y-3 text-sm text-stone-600">
                <li><a href="#" className="hover:text-amber-700">Contact Us</a></li>
                <li><a href="#" className="hover:text-amber-700">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-amber-700">Saddle Fitting Guide</a></li>
                <li><a href="#" className="hover:text-amber-700">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-stone-900 mb-4">Newsletter</h4>
              <p className="text-sm text-stone-600 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <form className="flex" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 bg-white border border-stone-300 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 w-full text-sm"
                />
                <button type="submit" className="bg-stone-900 text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-stone-800 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-200 text-center text-sm text-stone-400">
            <p>&copy; {new Date().getFullYear()} Equine Elegance Tack Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Drawer Components */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <SideNavDrawer
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
      />

      {/* Checkout Success Modal (Simulation) */}
      {checkoutComplete && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl transform scale-100 animate-in zoom-in duration-200">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mb-2">Order Confirmed!</h2>
            <p className="text-stone-600 mb-6">
              Thank you for your purchase. We've received your order and will begin processing it right away.
              Happy riding!
            </p>
            <div className="text-sm text-stone-400">Redirecting to store...</div>
          </div>
        </div>
      )}

      {/* CSS for hiding scrollbar on categories */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}