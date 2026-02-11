import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, ChevronDown, Heart } from 'lucide-react';

const categories = [
  { name: 'Electronics', subcategories: ['Phones', 'Laptops', 'Audio', 'Cameras'] },
  { name: 'Fashion', subcategories: ['Men', 'Women', 'Kids', 'Accessories'] },
  { name: 'Home & Living', subcategories: ['Furniture', 'Decor', 'Kitchen', 'Bedding'] },
  { name: 'Beauty', subcategories: ['Skincare', 'Makeup', 'Fragrance', 'Hair'] },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const cartCount = 3;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'py-3 bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg' 
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-coral flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">L</span>
                </div>
                <span className="text-xl font-semibold tracking-tight hidden sm:block">
                  LUXE<span className="text-primary">.</span>
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="relative"
                  onMouseEnter={() => setActiveCategory(category.name)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50">
                    {category.name}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeCategory === category.name ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {activeCategory === category.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-48 py-2 bg-card rounded-xl border border-border shadow-lg overflow-hidden"
                      >
                        {category.subcategories.map((sub) => (
                          <a
                            key={sub}
                            href="#"
                            className="block px-4 py-2.5 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary/50 transition-colors"
                          >
                            {sub}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full group">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full h-11 pl-12 pr-4 bg-secondary/50 border border-border/50 rounded-xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Mobile Search Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="md:hidden p-2.5 rounded-xl hover:bg-secondary/50 transition-colors"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* Wishlist */}
              <Link to="/account/wishlist">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:flex p-2.5 rounded-xl hover:bg-secondary/50 transition-colors relative"
                >
                  <Heart className="w-5 h-5" />
                </motion.div>
              </Link>

              {/* User Menu */}
              <Link to="/account">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <User className="w-5 h-5" />
                </motion.div>
              </Link>

              {/* Cart */}
              <Link to="/checkout">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative p-2.5 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-xs font-semibold rounded-full flex items-center justify-center"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-secondary/50 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Search */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden mt-4 overflow-hidden"
              >
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    className="w-full h-11 pl-12 pr-4 bg-secondary/50 border border-border/50 rounded-xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-card border-l border-border shadow-lg overflow-y-auto"
            >
              <div className="p-6 pt-20">
                <div className="space-y-1">
                  {categories.map((category) => (
                    <div key={category.name} className="py-2">
                      <p className="text-sm font-semibold text-foreground mb-2">{category.name}</p>
                      <div className="pl-4 space-y-1">
                        {category.subcategories.map((sub) => (
                          <a
                            key={sub}
                            href="#"
                            className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {sub}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-border space-y-4">
                  <Link to="/account" className="flex items-center gap-3 py-2 text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                    <User className="w-5 h-5" /> Account
                  </Link>
                  <Link to="/account/wishlist" className="flex items-center gap-3 py-2 text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                    <Heart className="w-5 h-5" /> Wishlist
                  </Link>
                  <Link to="/vendor" className="flex items-center gap-3 py-2 text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                    Vendor Dashboard
                  </Link>
                  <Link to="/admin" className="flex items-center gap-3 py-2 text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                    Admin Panel
                  </Link>
                  <Link to="/login" className="flex items-center gap-3 py-2 text-sm font-medium text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                    Login / Register
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
