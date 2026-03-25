import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, Star } from 'lucide-react';
import { AccountLayout } from '@/components/account/AccountLayout';
import { Button } from '@/components/ui/button';

import headphonesImg from '@/assets/products/headphones.jpg';
import watchImg from '@/assets/products/watch.jpg';
import bagImg from '@/assets/products/bag.jpg';
import sneakersImg from '@/assets/products/sneakers.jpg';
import perfumeImg from '@/assets/products/perfume.jpg';
import sunglassesImg from '@/assets/products/sunglasses.jpg';
import speakerImg from '@/assets/products/speaker.jpg';
import laptopImg from '@/assets/products/laptop.jpg';

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  inStock: boolean;
}

const initialWishlist: WishlistItem[] = [
  { id: 1, name: 'Premium Wireless Headphones', price: 299.99, originalPrice: 349.99, image: headphonesImg, rating: 4.8, inStock: true },
  { id: 2, name: 'Minimalist Gold Watch', price: 459.00, image: watchImg, rating: 4.7, inStock: true },
  { id: 3, name: 'Artisan Leather Messenger Bag', price: 189.00, image: bagImg, rating: 4.9, inStock: true },
  { id: 4, name: 'Classic White Sneakers', price: 129.99, image: sneakersImg, rating: 4.8, inStock: false },
  { id: 5, name: 'Luxury Eau de Parfum', price: 145.00, image: perfumeImg, rating: 4.9, inStock: true },
  { id: 6, name: 'Designer Aviator Sunglasses', price: 175.00, image: sunglassesImg, rating: 4.6, inStock: true },
  { id: 7, name: 'Smart Home Speaker', price: 199.00, originalPrice: 249.00, image: speakerImg, rating: 4.5, inStock: true },
  { id: 8, name: 'Ultra-Thin Laptop Pro', price: 1299.00, originalPrice: 1499.00, image: laptopImg, rating: 4.7, inStock: true },
];

const AccountWishlist = () => {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const handleRemove = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveToCart = (id: number) => {
    // In a real app, this would add to cart and optionally remove from wishlist
    console.log('Moving to cart:', id);
  };

  return (
    <AccountLayout title="Wishlist">
      {wishlist.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">Start adding items you love!</p>
          <Button asChild>
            <a href="/">Explore Products</a>
          </Button>
        </motion.div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6">{wishlist.length} items saved</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {wishlist.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ delay: index * 0.05 }}
                  layout
                  className="bg-card border border-border rounded-2xl overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                        <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                          Out of Stock
                        </span>
                      </div>
                    )}

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {item.originalPrice && (
                      <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-destructive text-destructive-foreground text-xs font-medium">
                        -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="text-sm font-medium">{item.rating}</span>
                    </div>

                    {/* Name */}
                    <h3 className="font-medium text-foreground mb-2 line-clamp-2">{item.name}</h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-semibold text-foreground">
                        ${item.price.toFixed(2)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                      className="w-full gap-2"
                      disabled={!item.inStock}
                      onClick={() => handleMoveToCart(item.id)}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {item.inStock ? 'Move to Cart' : 'Out of Stock'}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </AccountLayout>
  );
};

export default AccountWishlist;
