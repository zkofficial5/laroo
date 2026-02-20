import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Watch,
  Dumbbell,
  Book,
  Gift,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard, Product } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Footer } from "@/components/Footer";

// Product images
import headphonesImg from "@/assets/products/headphones.jpg";
import bagImg from "@/assets/products/bag.jpg";
import watchImg from "@/assets/products/watch.jpg";
import sunglassesImg from "@/assets/products/sunglasses.jpg";
import sneakersImg from "@/assets/products/sneakers.jpg";
import speakerImg from "@/assets/products/speaker.jpg";
import perfumeImg from "@/assets/products/perfume.jpg";
import laptopImg from "@/assets/products/laptop.jpg";

const categories = [
  { name: "Electronics", icon: Smartphone, count: 1240 },
  { name: "Fashion", icon: Shirt, count: 3560 },
  { name: "Home & Living", icon: Home, count: 890 },
  { name: "Beauty", icon: Sparkles, count: 1120 },
  { name: "Watches", icon: Watch, count: 450 },
  { name: "Sports", icon: Dumbbell, count: 780 },
  { name: "Books", icon: Book, count: 2340 },
  { name: "Gifts", icon: Gift, count: 560 },
];

const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    originalPrice: 349.99,
    image: headphonesImg,
    rating: 4.8,
    reviews: 234,
    badge: "sale",
  },
  {
    id: 2,
    name: "Artisan Leather Messenger Bag",
    price: 189.0,
    image: bagImg,
    rating: 4.9,
    reviews: 156,
    badge: "new",
  },
  {
    id: 3,
    name: "Minimalist Gold Watch",
    price: 459.0,
    originalPrice: 599.0,
    image: watchImg,
    rating: 4.7,
    reviews: 89,
    badge: "sale",
  },
  {
    id: 4,
    name: "Designer Aviator Sunglasses",
    price: 175.0,
    image: sunglassesImg,
    rating: 4.6,
    reviews: 312,
    badge: "trending",
  },
  {
    id: 5,
    name: "Classic White Sneakers",
    price: 129.99,
    image: sneakersImg,
    rating: 4.8,
    reviews: 567,
  },
  {
    id: 6,
    name: "Smart Home Speaker",
    price: 199.0,
    originalPrice: 249.0,
    image: speakerImg,
    rating: 4.5,
    reviews: 423,
    badge: "sale",
  },
  {
    id: 7,
    name: "Luxury Eau de Parfum",
    price: 145.0,
    image: perfumeImg,
    rating: 4.9,
    reviews: 178,
    badge: "new",
  },
  {
    id: 8,
    name: "Ultra-Thin Laptop Pro",
    price: 1299.0,
    originalPrice: 1499.0,
    image: laptopImg,
    rating: 4.7,
    reviews: 234,
    badge: "trending",
  },
];

const Index = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleClaimOffer = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else {
      // Navigate to offers page or show modal
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <SectionHeader
            title="Shop by Category"
            subtitle="Explore our curated collections"
            action={{ label: "View All Categories", href: "#" }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                icon={category.icon}
                count={category.count}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Trending Now"
            subtitle="Discover our most sought-after pieces"
            action={{ label: "View All Products", href: "#" }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading
              ? [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
              : products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-card via-secondary to-card border border-border"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
            <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12 lg:p-16">
              <div className="flex flex-col justify-center">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-primary font-semibold mb-4"
                >
                  Limited Time Offer
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
                >
                  Get 30% Off Your First Order
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-muted-foreground mb-8 max-w-md"
                >
                  Join our community of style enthusiasts and enjoy exclusive
                  member benefits, early access to sales, and personalized
                  recommendations.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap gap-4"
                >
                  <motion.button
                    onClick={handleClaimOffer}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:shadow-glow transition-shadow"
                  >
                    Claim Offer
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-secondary text-foreground rounded-xl font-semibold border border-border hover:bg-muted transition-colors"
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
                  <div className="relative text-[120px] font-bold text-gradient">
                    30%
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Free Shipping", desc: "On orders over $100" },
              { label: "Secure Payment", desc: "100% Protected" },
              { label: "Easy Returns", desc: "30-day return policy" },
              { label: "24/7 Support", desc: "Dedicated support" },
            ].map((badge, index) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-semibold text-foreground mb-1">
                  {badge.label}
                </p>
                <p className="text-sm text-muted-foreground">{badge.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
