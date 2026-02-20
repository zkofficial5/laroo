<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\OrderItem;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VendorController extends Controller
{
    /**
     * Get vendor dashboard stats
     */
    public function dashboard(Request $request)
    {
        $user = $request->user();

        if (!$user->isVendor()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        // Get stats
        $totalProducts = Product::where('vendor_id', $user->id)->count();
        $activeProducts = Product::where('vendor_id', $user->id)
            ->where('status', 'active')
            ->count();
        
        $totalOrders = OrderItem::where('vendor_id', $user->id)->distinct('order_id')->count();
        
        $totalRevenue = OrderItem::where('vendor_id', $user->id)
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->whereIn('orders.status', ['delivered'])
            ->sum('order_items.subtotal');

        $pendingOrders = OrderItem::where('vendor_id', $user->id)
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.status', 'pending')
            ->distinct('order_id')
            ->count();

        // Recent orders
        $recentOrders = OrderItem::where('vendor_id', $user->id)
            ->with(['order.user', 'product'])
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->orderBy('orders.created_at', 'desc')
            ->limit(10)
            ->get();

        // Top selling products
        $topProducts = Product::where('vendor_id', $user->id)
            ->orderBy('sales_count', 'desc')
            ->limit(5)
            ->get();

        // Sales chart data (last 30 days)
        $salesData = OrderItem::where('vendor_id', $user->id)
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.created_at', '>=', now()->subDays(30))
            ->select(
                DB::raw('DATE(orders.created_at) as date'),
                DB::raw('SUM(order_items.subtotal) as revenue'),
                DB::raw('COUNT(DISTINCT order_items.order_id) as orders')
            )
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json([
            'success' => true,
            'stats' => [
                'total_products' => $totalProducts,
                'active_products' => $activeProducts,
                'total_orders' => $totalOrders,
                'total_revenue' => round($totalRevenue, 2),
                'pending_orders' => $pendingOrders,
            ],
            'recent_orders' => $recentOrders,
            'top_products' => $topProducts,
            'sales_chart' => $salesData,
        ]);
    }

    /**
     * Get vendor's products
     */
    public function products(Request $request)
    {
        $user = $request->user();

        if (!$user->isVendor()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $query = Product::with('category')
            ->where('vendor_id', $user->id);

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('sku', 'like', "%{$search}%");
            });
        }

        $products = $query->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'products' => $products,
        ]);
    }

    /**
     * Get vendor's orders
     */
    public function orders(Request $request)
    {
        $user = $request->user();

        if (!$user->isVendor()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $query = OrderItem::where('vendor_id', $user->id)
            ->with(['order.user', 'product'])
            ->join('orders', 'order_items.order_id', '=', 'orders.id');

        // Filter by status
        if ($request->has('status')) {
            $query->where('orders.status', $request->status);
        }

        $orderItems = $query->orderBy('orders.created_at', 'desc')
            ->select('order_items.*')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'order_items' => $orderItems,
        ]);
    }

    /**
     * Update order status (vendor can only mark as processing/shipped)
     */
    public function updateOrderStatus(Request $request, $orderId)
    {
        $user = $request->user();

        if (!$user->isVendor()) {
            return response()->json([
                'success' => false,
                'message' => 'Access denied',
            ], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:processing,shipped',
            'tracking_number' => 'nullable|string',
        ]);

        $order = Order::findOrFail($orderId);

        // Check if vendor has items in this order
        $hasItems = OrderItem::where('order_id', $orderId)
            ->where('vendor_id', $user->id)
            ->exists();

        if (!$hasItems) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($validated['status'] === 'shipped') {
            $order->markAsShipped($validated['tracking_number'] ?? null);
        } else {
            $order->status = $validated['status'];
            $order->save();
        }

        return response()->json([
            'success' => true,
            'message' => 'Order status updated',
            'order' => $order,
        ]);
    }
}
