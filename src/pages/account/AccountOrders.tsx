import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Eye, Download, X, Check, Truck, Clock, MapPin, CreditCard } from 'lucide-react';
import { AccountLayout } from '@/components/account/AccountLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import headphonesImg from '@/assets/products/headphones.jpg';
import watchImg from '@/assets/products/watch.jpg';
import bagImg from '@/assets/products/bag.jpg';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  address: string;
  paymentMethod: string;
  trackingNumber?: string;
}

const orders: Order[] = [
  {
    id: 'LX123456',
    date: 'February 5, 2026',
    items: [
      { id: 1, name: 'Premium Wireless Headphones', price: 299.99, quantity: 1, image: headphonesImg },
      { id: 2, name: 'Minimalist Gold Watch', price: 459.00, quantity: 1, image: watchImg },
    ],
    total: 758.99,
    status: 'Delivered',
    address: '123 Main Street, Apt 4B, New York, NY 10001',
    paymentMethod: 'Visa ending in 4242',
    trackingNumber: '1Z999AA10123456784',
  },
  {
    id: 'LX123455',
    date: 'January 28, 2026',
    items: [
      { id: 3, name: 'Artisan Leather Messenger Bag', price: 189.00, quantity: 1, image: bagImg },
    ],
    total: 189.00,
    status: 'Shipped',
    address: '456 Business Ave, Suite 100, New York, NY 10002',
    paymentMethod: 'PayPal',
    trackingNumber: '1Z999AA10123456785',
  },
  {
    id: 'LX123454',
    date: 'January 15, 2026',
    items: [
      { id: 1, name: 'Premium Wireless Headphones', price: 299.99, quantity: 2, image: headphonesImg },
      { id: 2, name: 'Minimalist Gold Watch', price: 459.00, quantity: 1, image: watchImg },
    ],
    total: 1058.98,
    status: 'Processing',
    address: '123 Main Street, Apt 4B, New York, NY 10001',
    paymentMethod: 'Mastercard ending in 5555',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Delivered':
      return 'bg-success/10 text-success border-success/30';
    case 'Shipped':
      return 'bg-info/10 text-info border-info/30';
    case 'Processing':
      return 'bg-warning/10 text-warning border-warning/30';
    case 'Cancelled':
      return 'bg-destructive/10 text-destructive border-destructive/30';
    default:
      return 'bg-muted text-muted-foreground border-border';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Delivered':
      return Check;
    case 'Shipped':
      return Truck;
    case 'Processing':
      return Clock;
    default:
      return Package;
  }
};

const AccountOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const timelineSteps = [
    { status: 'Processing', label: 'Order Placed', description: 'Your order has been confirmed' },
    { status: 'Shipped', label: 'Shipped', description: 'Package is on the way' },
    { status: 'Delivered', label: 'Delivered', description: 'Package has been delivered' },
  ];

  const getStepStatus = (orderStatus: string, stepStatus: string) => {
    const statusOrder = ['Processing', 'Shipped', 'Delivered'];
    const orderIndex = statusOrder.indexOf(orderStatus);
    const stepIndex = statusOrder.indexOf(stepStatus);
    
    if (stepIndex < orderIndex) return 'completed';
    if (stepIndex === orderIndex) return 'current';
    return 'pending';
  };

  return (
    <AccountLayout title="My Orders">
      <div className="space-y-4">
        {orders.map((order, index) => {
          const StatusIcon = getStatusIcon(order.status);
          
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              {/* Order Header */}
              <div className="p-4 md:p-6 border-b border-border bg-secondary/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-foreground">Order #{order.id}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                        <StatusIcon className="w-3 h-3 inline-block mr-1" />
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold">${order.total.toFixed(2)}</span>
                    <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="p-4 md:p-6">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {order.items.slice(0, 3).map((item) => (
                      <img
                        key={item.id}
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border-2 border-card"
                      />
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center border-2 border-card text-sm font-medium">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} item{order.items.length > 1 ? 's' : ''}
                    </p>
                    <p className="text-sm text-foreground truncate">
                      {order.items.map((i) => i.name).join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Order Details Modal */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order #{selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-6 mt-4">
              {/* Timeline */}
              <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                <h3 className="font-semibold mb-4">Order Status</h3>
                <div className="relative">
                  <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border" />
                  {timelineSteps.map((step, index) => {
                    const stepStatus = getStepStatus(selectedOrder.status, step.status);
                    return (
                      <div key={step.status} className="relative flex gap-4 pb-6 last:pb-0">
                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                          stepStatus === 'completed' ? 'bg-success text-success-foreground' :
                          stepStatus === 'current' ? 'bg-primary text-primary-foreground' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {stepStatus === 'completed' ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-medium">{index + 1}</span>
                          )}
                        </div>
                        <div>
                          <p className={`font-medium ${stepStatus === 'pending' ? 'text-muted-foreground' : 'text-foreground'}`}>
                            {step.label}
                          </p>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-semibold mb-4">Order Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-secondary/30 border border-border">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">Shipping Address</span>
                  </div>
                  <p className="text-sm text-foreground">{selectedOrder.address}</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <CreditCard className="w-4 h-4" />
                    <span className="text-sm font-medium">Payment Method</span>
                  </div>
                  <p className="text-sm text-foreground">{selectedOrder.paymentMethod}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Invoice
                </Button>
                {selectedOrder.trackingNumber && (
                  <Button className="gap-2">
                    <Truck className="w-4 h-4" />
                    Track Package
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
};

export default AccountOrders;
