<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Wishlist;
use App\Models\Review;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics for current user
     */
    public function stats(Request $request)
    {
        try {
            $user = $request->user();

            // Count total orders
            $totalOrders = Order::where('user_id', $user->id)->count();

            // Count wishlist items
            $wishlistCount = Wishlist::where('user_id', $user->id)->count();

            // Count pending reviews (orders that are delivered but not reviewed)
            $pendingReviews = 0;
            
            // Get delivered orders
            $deliveredOrders = Order::where('user_id', $user->id)
                ->where('status', 'delivered')
                ->get();

            // For each delivered order, check if products have been reviewed
            foreach ($deliveredOrders as $order) {
                $orderItems = $order->items; // Assuming order has items relationship
                
                foreach ($orderItems as $item) {
                    // Check if this product has been reviewed by this user
                    $reviewed = Review::where('user_id', $user->id)
                        ->where('product_id', $item->product_id)
                        ->exists();
                    
                    if (!$reviewed) {
                        $pendingReviews++;
                    }
                }
            }

            return response()->json([
                'success' => true,
                'stats' => [
                    'total_orders' => $totalOrders,
                    'wishlist_count' => $wishlistCount,
                    'pending_reviews' => $pendingReviews,
                ]
            ]);
        } catch (\Exception $e) {
            // If Review model doesn't exist yet, return stats without pending reviews
            $user = $request->user();
            
            $totalOrders = Order::where('user_id', $user->id)->count();
            $wishlistCount = Wishlist::where('user_id', $user->id)->count();

            return response()->json([
                'success' => true,
                'stats' => [
                    'total_orders' => $totalOrders,
                    'wishlist_count' => $wishlistCount,
                    'pending_reviews' => 0,
                ]
            ]);
        }
    }
}