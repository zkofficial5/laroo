import { DollarSign, ShoppingCart, Package, Clock, Plus, BarChart3, Boxes } from "lucide-react";
import { VendorLayout } from "@/components/vendor/VendorLayout";
import { StatsCard } from "@/components/vendor/StatsCard";
import { SalesChart } from "@/components/vendor/SalesChart";
import { LowStockAlerts } from "@/components/vendor/LowStockAlerts";
import { RecentOrdersTable } from "@/components/vendor/RecentOrdersTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Sales",
    value: "$48,562",
    icon: DollarSign,
    trend: { value: 12.5, isPositive: true },
    iconColor: "bg-green-500",
  },
  {
    title: "Total Orders",
    value: "1,284",
    icon: ShoppingCart,
    trend: { value: 8.2, isPositive: true },
    iconColor: "bg-blue-500",
  },
  {
    title: "Total Products",
    value: "156",
    icon: Package,
    trend: { value: 3.1, isPositive: true },
    iconColor: "bg-purple-500",
  },
  {
    title: "Pending Orders",
    value: "23",
    icon: Clock,
    trend: { value: 2.4, isPositive: false },
    iconColor: "bg-amber-500",
  },
];

const quickActions = [
  { title: "Add Product", icon: Plus, path: "/vendor/products/new", color: "bg-gradient-coral" },
  { title: "Manage Inventory", icon: Boxes, path: "/vendor/products", color: "bg-blue-500" },
  { title: "View Reports", icon: BarChart3, path: "/vendor/analytics", color: "bg-purple-500" },
];

export default function VendorDashboard() {
  return (
    <VendorLayout title="Dashboard" subtitle="Welcome back! Here's what's happening with your store.">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <SalesChart />
        
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action) => (
              <Link key={action.title} to={action.path}>
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 h-14 hover:bg-accent"
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium">{action.title}</span>
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders and Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentOrdersTable />
        </div>
        <LowStockAlerts />
      </div>
    </VendorLayout>
  );
}
