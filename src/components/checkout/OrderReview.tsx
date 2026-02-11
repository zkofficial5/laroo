import { motion } from 'framer-motion';
import { MapPin, CreditCard, Package, Check } from 'lucide-react';

interface OrderReviewProps {
  shippingData: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
}

export const OrderReview = ({ shippingData, paymentMethod, items }: OrderReviewProps) => {
  const getPaymentMethodLabel = () => {
    switch (paymentMethod) {
      case 'card':
        return 'Credit/Debit Card';
      case 'wallet':
        return 'Digital Wallet';
      case 'cod':
        return 'Cash on Delivery';
      default:
        return paymentMethod;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
          <Check className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-xl font-semibold">Review Your Order</h2>
        <p className="text-muted-foreground">Please verify all details before placing your order</p>
      </div>

      {/* Shipping Address */}
      <div className="p-4 rounded-xl bg-secondary/30 border border-border">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-primary" />
          <span className="font-semibold">Shipping Address</span>
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p className="text-foreground font-medium">{shippingData.fullName}</p>
          <p>{shippingData.address}</p>
          <p>
            {shippingData.city}, {shippingData.state} {shippingData.postalCode}
          </p>
          <p>{shippingData.country}</p>
          <p className="pt-2">{shippingData.email}</p>
          <p>{shippingData.phone}</p>
        </div>
      </div>

      {/* Payment Method */}
      <div className="p-4 rounded-xl bg-secondary/30 border border-border">
        <div className="flex items-center gap-2 mb-3">
          <CreditCard className="w-5 h-5 text-primary" />
          <span className="font-semibold">Payment Method</span>
        </div>
        <p className="text-sm text-muted-foreground">{getPaymentMethodLabel()}</p>
      </div>

      {/* Order Items */}
      <div className="p-4 rounded-xl bg-secondary/30 border border-border">
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-primary" />
          <span className="font-semibold">Order Items ({items.length})</span>
        </div>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1">
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                <p className="text-sm font-medium text-primary">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
