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
import { api } from "@/lib/api";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard, Product } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Footer } from "@/components/Footer";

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

const Index = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch real products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await api.getProducts();

        if (response.success) {
          // Transform backend data to match frontend Product interface
          const transformedProducts = response.products.data.map(
            (item: any) => ({
              id: item.id,
              name: item.name,
              price: parseFloat(item.price),
              originalPrice: item.compare_price
                ? parseFloat(item.compare_price)
                : undefined,
              image:
                item.images && item.images.length > 0
                  ? item.images[0]
                  : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
              rating: parseFloat(item.rating) || 4.5,
              reviews: item.reviews_count || 0,
              badge: item.is_featured ? "trending" : undefined,
            }),
          );

          setProducts(transformedProducts);
          setError(null);
        } else {
          setError("Failed to load products");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(
          "Could not connect to backend. Make sure it's running on port 8000.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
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

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive">
              <p className="font-medium">⚠️ {error}</p>
              <p className="text-sm mt-1">
                Check that your Laravel backend is running:{" "}
                <code>php artisan serve</code>
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading
              ? [...Array(8)].map((_, i) => <ProductSkeleton key={i} />)
              : products.length > 0
                ? products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                    />
                  ))
                : !error && (
                    <div className="col-span-full text-center py-12">
                      <p className="text-muted-foreground">
                        No products found. Run database seeder to add test
                        products.
                      </p>
                      <code className="text-sm bg-secondary px-3 py-1 rounded mt-2 inline-block">
                        php artisan migrate:fresh --seed
                      </code>
                    </div>
                  )}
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
