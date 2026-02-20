<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Product;
use App\Models\Order;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    /**
     * Get admin dashboard stats
     */
    public function dashboard(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        // Get stats
        $totalUsers = User::where('role', 'customer')->count();
        $totalVendors = User::where('role', 'vendor')->count();
        $totalProducts = Product::count();
        $activeProducts = Product::where('status', 'active')->count();
        $totalOrders = Order::count();
        
        $totalRevenue = Order::whereIn('status', ['delivered'])
            ->sum('total');

        $pendingOrders = Order::where('status', 'pending')->count();

        // Recent orders
        $recentOrders = Order::with(['user', 'items'])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // Revenue chart (last 30 days)
        $revenueData = Order::where('created_at', '>=', now()->subDays(30))
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('SUM(total) as revenue'),
                DB::raw('COUNT(*) as orders')
            )
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // Top vendors by sales
        $topVendors = User::where('role', 'vendor')
            ->withCount('products')
            ->with(['products' => function ($q) {
                $q->select('vendor_id', DB::raw('SUM(sales_count) as total_sales'))
                  ->groupBy('vendor_id');
            }])
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'stats' => [
                'total_users' => $totalUsers,
                'total_vendors' => $totalVendors,
                'total_products' => $totalProducts,
                'active_products' => $activeProducts,
                'total_orders' => $totalOrders,
                'total_revenue' => round($totalRevenue, 2),
                'pending_orders' => $pendingOrders,
            ],
            'recent_orders' => $recentOrders,
            'revenue_chart' => $revenueData,
            'top_vendors' => $topVendors,
        ]);
    }

    /**
     * Get all users
     */
    public function users(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $query = User::query();

        // Filter by role
        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'users' => $users,
        ]);
    }

    /**
     * Get all vendors
     */
    public function vendors(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $vendors = User::where('role', 'vendor')
            ->withCount('products')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'vendors' => $vendors,
        ]);
    }

    /**
     * Update vendor status
     */
    public function updateVendorStatus(Request $request, $vendorId)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:active,inactive,banned',
        ]);

        $vendor = User::where('role', 'vendor')->findOrFail($vendorId);
        $vendor->status = $validated['status'];
        $vendor->save();

        // If banned, deactivate all products
        if ($validated['status'] === 'banned') {
            Product::where('vendor_id', $vendorId)
                ->update(['status' => 'archived']);
        }

        return response()->json([
            'success' => true,
            'message' => 'Vendor status updated',
            'vendor' => $vendor,
        ]);
    }

    /**
     * Get all orders
     */
    public function orders(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $query = Order::with(['user', 'items.product']);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $orders = $query->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'orders' => $orders,
        ]);
    }

    /**
     * Get all products
     */
    public function products(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $query = Product::with(['vendor', 'category']);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $products = $query->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'products' => $products,
        ]);
    }

    /**
     * Manage categories
     */
    public function categories(Request $request)
    {
        $user = $request->user();

        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $categories = Category::withCount('products')
            ->orderBy('sort_order')
            ->get();

        return response()->json([
            'success' => true,
            'categories' => $categories,
        ]);
    }
}
