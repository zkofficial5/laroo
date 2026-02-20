<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Get user's cart
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        $cart = Cart::with(['items.product.vendor', 'items.product.category'])
            ->firstOrCreate(['user_id' => $user->id]);

        $subtotal = $cart->getSubtotal();
        $totalItems = $cart->getTotalItems();

        return response()->json([
            'success' => true,
            'cart' => $cart,
            'subtotal' => $subtotal,
            'total_items' => $totalItems,
        ]);
    }

    /**
     * Add item to cart
     */
    public function addItem(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'variant_details' => 'nullable|array',
        ]);

        $user = $request->user();
        $product = Product::findOrFail($validated['product_id']);

        // Check stock
        if ($product->stock_quantity < $validated['quantity']) {
            return response()->json([
                'success' => false,
                'message' => 'Insufficient stock available',
            ], 400);
        }

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);

        // Check if item already exists
        $existingItem = $cart->items()
            ->where('product_id', $validated['product_id'])
            ->first();

        if ($existingItem) {
            $newQuantity = $existingItem->quantity + $validated['quantity'];
            
            if ($product->stock_quantity < $newQuantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Insufficient stock available',
                ], 400);
            }

            $existingItem->quantity = $newQuantity;
            $existingItem->save();
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'product_id' => $validated['product_id'],
                'quantity' => $validated['quantity'],
                'variant_details' => $validated['variant_details'] ?? null,
            ]);
        }

        $cart->load(['items.product']);

        return response()->json([
            'success' => true,
            'message' => 'Item added to cart',
            'cart' => $cart,
        ]);
    }

    /**
     * Update cart item quantity
     */
    public function updateItem(Request $request, $itemId)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $user = $request->user();
        $cart = Cart::where('user_id', $user->id)->firstOrFail();
        
        $item = CartItem::where('cart_id', $cart->id)
            ->where('id', $itemId)
            ->firstOrFail();

        $product = $item->product;

        // Check stock
        if ($product->stock_quantity < $validated['quantity']) {
            return response()->json([
                'success' => false,
                'message' => 'Insufficient stock available',
            ], 400);
        }

        $item->quantity = $validated['quantity'];
        $item->save();

        $cart->load(['items.product']);

        return response()->json([
            'success' => true,
            'message' => 'Cart updated',
            'cart' => $cart,
        ]);
    }

    /**
     * Remove item from cart
     */
    public function removeItem(Request $request, $itemId)
    {
        $user = $request->user();
        $cart = Cart::where('user_id', $user->id)->firstOrFail();
        
        CartItem::where('cart_id', $cart->id)
            ->where('id', $itemId)
            ->delete();

        $cart->load(['items.product']);

        return response()->json([
            'success' => true,
            'message' => 'Item removed from cart',
            'cart' => $cart,
        ]);
    }

    /**
     * Clear cart
     */
    public function clear(Request $request)
    {
        $user = $request->user();
        $cart = Cart::where('user_id', $user->id)->first();

        if ($cart) {
            $cart->items()->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Cart cleared',
        ]);
    }
}
