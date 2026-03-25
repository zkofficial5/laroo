import {
  DollarSign,
  ShoppingCart,
  Store,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Revenue",
    value: "$248,562",
    icon: DollarSign,
    trend: { value: 18.2, isPositive: true },
    color: "bg-green-500",
  },
  {
    title: "Total Orders",
    value: "8,429",
    icon: ShoppingCart,
    trend: { value: 12.5, isPositive: true },
    color: "bg-blue-500",
  },
  {
    title: "Active Vendors",
    value: "156",
    icon: Store,
    trend: { value: 8.1, isPositive: true },
    color: "bg-purple-500",
  },
  {
    title: "Total Customers",
    value: "24,892",
    icon: Users,
    trend: { value: 15.3, isPositive: true },
    color: "bg-amber-500",
  },
  {
    title: "Active Products",
    value: "3,847",
    icon: Package,
    trend: { value: 5.2, isPositive: true },
    color: "bg-primary",
  },
];

const revenueData = [
  { name: "Jan", revenue: 45000 },
  { name: "Feb", revenue: 52000 },
  { name: "Mar", revenue: 48000 },
  { name: "Apr", revenue: 61000 },
  { name: "May", revenue: 55000 },
  { name: "Jun", revenue: 67000 },
  { name: "Jul", revenue: 72000 },
];

const categoryData = [
  { name: "Electronics", value: 35, color: "hsl(var(--primary))" },
  { name: "Fashion", value: 25, color: "hsl(var(--coral))" },
  { name: "Home", value: 20, color: "#8b5cf6" },
  { name: "Sports", value: 12, color: "#10b981" },
  { name: "Other", value: 8, color: "#6b7280" },
];

const recentVendors = [
  { id: 1, name: "TechGadgets Pro", email: "tech@example.com", products: 45, sales: "$12,450", status: "active" },
  { id: 2, name: "Fashion Hub", email: "fashion@example.com", products: 120, sales: "$28,900", status: "pending" },
  { id: 3, name: "Home Essentials", email: "home@example.com", products: 78, sales: "$15,200", status: "active" },
  { id: 4, name: "Sports World", email: "sports@example.com", products: 56, sales: "$8,750", status: "suspended" },
];

const statusStyles: Record<string, string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  suspended: "bg-red-500/10 text-red-500 border-red-500/20",
};

export default function AdminDashboard() {
  return (
    <AdminLayout title="Dashboard" subtitle="Overview of your platform's performance">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover-lift">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        stat.trend.isPositive ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {stat.trend.value}%
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs fill-muted-foreground" />
                  <YAxis className="text-xs fill-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {cat.name} ({cat.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Vendors */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Vendors</CardTitle>
          <Link to="/admin/vendors">
            <Button variant="outline" size="sm">
              View All
              <ArrowUpRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Vendor
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">
                    Products
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Sales
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentVendors.map((vendor) => (
                  <tr key={vendor.id} className="border-b last:border-0">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {vendor.email}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      {vendor.products}
                    </td>
                    <td className="py-3 px-4 font-semibold">{vendor.sales}</td>
                    <td className="py-3 px-4">
                      <Badge
                        variant="outline"
                        className={statusStyles[vendor.status]}
                      >
                        {vendor.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
