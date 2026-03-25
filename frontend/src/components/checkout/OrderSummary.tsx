import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Loader2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  onApplyCoupon: (code: string) => Promise<boolean>;
  appliedCoupon?: string;
  onRemoveCoupon: () => void;
}

export const OrderSummary = ({
  items,
  subtotal,
  shipping,
  tax,
  discount,
  total,
  onApplyCoupon,
  appliedCoupon,
  onRemoveCoupon,
}: OrderSummaryProps) => {
  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    
    setIsApplying(true);
    setCouponError('');
    
    const success = await onApplyCoupon(couponCode);
    
    if (!success) {
      setCouponError('Invalid or expired coupon code');
    } else {
      setCouponCode('');
    }
    
    setIsApplying(false);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              <p className="text-sm font-medium text-foreground">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon Code */}
      <div className="mb-6 pb-6 border-b border-border">
        {appliedCoupon ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-between p-3 rounded-xl bg-success/10 border border-success/30"
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">
                {appliedCoupon} applied
              </span>
            </div>
            <button
              onClick={onRemoveCoupon}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Promo code"
                  className="pl-9"
                />
              </div>
              <Button
                variant="outline"
                onClick={handleApplyCoupon}
                disabled={isApplying || !couponCode.trim()}
              >
                {isApplying ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Apply'
                )}
              </Button>
            </div>
            {couponError && (
              <p className="text-sm text-destructive">{couponError}</p>
            )}
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground">
            {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span className="text-foreground">${tax.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex justify-between text-sm text-success"
          >
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </motion.div>
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <span className="text-lg font-semibold">Total</span>
        <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
      </div>
    </div>
  );
};
