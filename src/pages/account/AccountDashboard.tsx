import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Package, Heart, Star, ArrowRight, TrendingUp } from 'lucide-react';
import { AccountLayout } from '@/components/account/AccountLayout';
import { Button } from '@/components/ui/button';

const stats = [
  { label: 'Total Orders', value: 12, icon: Package, color: 'text-primary', bgColor: 'bg-primary/10' },
  { label: 'Wishlist Items', value: 8, icon: Heart, color: 'text-destructive', bgColor: 'bg-destructive/10' },
  { label: 'Pending Reviews', value: 3, icon: Star, color: 'text-warning', bgColor: 'bg-warning/10' },
];

const recentOrders = [
  { id: 'LX123456', date: 'Feb 5, 2026', items: 2, total: 758.99, status: 'Delivered' },
  { id: 'LX123455', date: 'Jan 28, 2026', items: 1, total: 299.99, status: 'Shipped' },
  { id: 'LX123454', date: 'Jan 15, 2026', items: 3, total: 1249.00, status: 'Processing' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Delivered':
      return 'bg-success/10 text-success';
    case 'Shipped':
      return 'bg-info/10 text-info';
    case 'Processing':
      return 'bg-warning/10 text-warning';
    case 'Cancelled':
      return 'bg-destructive/10 text-destructive';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const AccountDashboard = () => {
  return (
    <AccountLayout title="Dashboard">
      {/* Stats Grid */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Orders</h2>
          <Button variant="ghost" asChild className="gap-2">
            <Link to="/account/orders">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-secondary/30 border border-border"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-medium text-foreground">#{order.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{order.date}</span>
                  <span>•</span>
                  <span>{order.items} item{order.items > 1 ? 's' : ''}</span>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="font-semibold text-foreground">${order.total.toFixed(2)}</span>
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/account/orders/${order.id}`}>View</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid sm:grid-cols-2 gap-4 mt-6"
      >
        <Link
          to="/account/wishlist"
          className="group p-6 rounded-2xl bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 hover:border-destructive/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <Heart className="w-8 h-8 text-destructive mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Your Wishlist</h3>
              <p className="text-sm text-muted-foreground">8 items waiting for you</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
          </div>
        </Link>

        <Link
          to="/"
          className="group p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <TrendingUp className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Explore Trending</h3>
              <p className="text-sm text-muted-foreground">Discover new arrivals</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </motion.div>
    </AccountLayout>
  );
};

export default AccountDashboard;
