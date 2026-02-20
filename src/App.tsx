// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
// import NotFound from "./pages/NotFound";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Checkout from "./pages/Checkout";
// import AccountDashboard from "./pages/account/AccountDashboard";
// import AccountOrders from "./pages/account/AccountOrders";
// import AccountWishlist from "./pages/account/AccountWishlist";
// import AccountAddresses from "./pages/account/AccountAddresses";
// import AccountSettings from "./pages/account/AccountSettings";
// // Vendor pages
// import VendorDashboard from "./pages/vendor/VendorDashboard";
// import VendorProducts from "./pages/vendor/VendorProducts";
// import VendorProductForm from "./pages/vendor/VendorProductForm";
// import VendorOrders from "./pages/vendor/VendorOrders";
// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminVendors from "./pages/admin/AdminVendors";
// import AdminUsers from "./pages/admin/AdminUsers";
// import AdminCategories from "./pages/admin/AdminCategories";
// import AdminSettings from "./pages/admin/AdminSettings";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Index />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/checkout" element={<Checkout />} />
//           {/* Account Routes */}
//           <Route path="/account" element={<AccountDashboard />} />
//           <Route path="/account/orders" element={<AccountOrders />} />
//           <Route path="/account/wishlist" element={<AccountWishlist />} />
//           <Route path="/account/addresses" element={<AccountAddresses />} />
//           <Route path="/account/settings" element={<AccountSettings />} />
//           {/* Vendor Routes */}
//           <Route path="/vendor" element={<VendorDashboard />} />
//           <Route path="/vendor/products" element={<VendorProducts />} />
//           <Route path="/vendor/products/new" element={<VendorProductForm />} />
//           <Route path="/vendor/products/:id/edit" element={<VendorProductForm />} />
//           <Route path="/vendor/orders" element={<VendorOrders />} />
//           {/* Admin Routes */}
//           <Route path="/admin" element={<AdminDashboard />} />
//           <Route path="/admin/vendors" element={<AdminVendors />} />
//           <Route path="/admin/users" element={<AdminUsers />} />
//           <Route path="/admin/categories" element={<AdminCategories />} />
//           <Route path="/admin/settings" element={<AdminSettings />} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import AccountDashboard from "./pages/account/AccountDashboard";
import AccountOrders from "./pages/account/AccountOrders";
import AccountWishlist from "./pages/account/AccountWishlist";
import AccountAddresses from "./pages/account/AccountAddresses";
import AccountSettings from "./pages/account/AccountSettings";
// Vendor pages
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorProducts from "./pages/vendor/VendorProducts";
import VendorProductForm from "./pages/vendor/VendorProductForm";
import VendorOrders from "./pages/vendor/VendorOrders";
// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminSettings from "./pages/admin/AdminSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/checkout" element={<Checkout />} />
            {/* Account Routes */}
            <Route path="/account" element={<AccountDashboard />} />
            <Route path="/account/orders" element={<AccountOrders />} />
            <Route path="/account/wishlist" element={<AccountWishlist />} />
            <Route path="/account/addresses" element={<AccountAddresses />} />
            <Route path="/account/settings" element={<AccountSettings />} />
            {/* Vendor Routes */}
            <Route path="/vendor" element={<VendorDashboard />} />
            <Route path="/vendor/products" element={<VendorProducts />} />
            <Route
              path="/vendor/products/new"
              element={<VendorProductForm />}
            />
            <Route
              path="/vendor/products/:id/edit"
              element={<VendorProductForm />}
            />
            <Route path="/vendor/orders" element={<VendorOrders />} />
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/vendors" element={<AdminVendors />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
