import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";

interface AccountLayoutProps {
  children: React.ReactNode;
  title: string;
}

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/account",
  },
  { id: "orders", label: "My Orders", icon: Package, path: "/account/orders" },
  { id: "wishlist", label: "Wishlist", icon: Heart, path: "/account/wishlist" },
  {
    id: "addresses",
    label: "Addresses",
    icon: MapPin,
    path: "/account/addresses",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/account/settings",
  },
];

export const AccountLayout = ({ children, title }: AccountLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const currentPath = location.pathname;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h1 className="text-2xl font-bold">{title}</h1>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>

          <div className="flex gap-8">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-card border border-border rounded-2xl p-4 sticky top-24">
                <div className="flex items-center gap-3 p-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {user ? getInitials(user.name) : "U"}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {user?.name || "User"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {user?.email || "email@example.com"}
                    </p>
                  </div>
                </div>

                <nav className="space-y-1">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPath === item.path;

                    return (
                      <Link
                        key={item.id}
                        to={item.path}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                          isActive
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-6 pt-6 border-t border-border">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-3 py-2.5 w-full text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </div>
              </div>
            </aside>

            {/* Mobile Sidebar */}
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 lg:hidden"
              >
                <div
                  className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                  onClick={() => setIsSidebarOpen(false)}
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  className="absolute left-0 top-0 bottom-0 w-72 bg-card border-r border-border p-4"
                >
                  <div className="flex items-center gap-3 p-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold text-lg">
                        {user ? getInitials(user.name) : "U"}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {user?.name || "User"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {user?.email || "email@example.com"}
                      </p>
                    </div>
                  </div>

                  <nav className="space-y-1">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentPath === item.path;

                      return (
                        <Link
                          key={item.id}
                          to={item.path}
                          onClick={() => setIsSidebarOpen(false)}
                          className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all ${
                            isActive
                              ? "bg-primary/10 text-primary font-medium"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5" />
                            {item.label}
                          </div>
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="mt-6 pt-6 border-t border-border">
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsSidebarOpen(false);
                      }}
                      className="flex items-center gap-3 px-3 py-3 w-full text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              <h1 className="hidden lg:block text-3xl font-bold mb-6">
                {title}
              </h1>
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};
