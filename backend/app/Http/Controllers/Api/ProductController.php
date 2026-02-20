<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Get all products with filters
     */
    public function index(Request $request)
    {
        $query = Product::with(['vendor', 'category', 'reviews'])
            ->where('status', 'active');

        // Filter by category
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by vendor
        if ($request->has('vendor_id')) {
            $query->where('vendor_id', $request->vendor_id);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('brand', 'like', "%{$search}%");
            });
        }

        // Filter by price range
        if ($request->has('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // Filter by brand
        if ($request->has('brand')) {
            $query->where('brand', $request->brand);
        }

        // Filter by rating
        if ($request->has('min_rating')) {
            $query->where('rating', '>=', $request->min_rating);
        }

        // Featured products
        if ($request->has('featured')) {
            $query->where('is_featured', true);
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        
        if ($sortBy === 'price') {
            $query->orderBy('price', $sortOrder);
        } elseif ($sortBy === 'name') {
            $query->orderBy('name', $sortOrder);
        } elseif ($sortBy === 'rating') {
            $query->orderBy('rating', $sortOrder);
        } elseif ($sortBy === 'popular') {
            $query->orderBy('sales_count', 'desc');
        } else {
            $query->orderBy('created_at', $sortOrder);
        }

        $perPage = $request->get('per_page', 12);
        $products = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'products' => $products,
        ]);
    }

    /**
     * Get single product by ID or slug
     */
    public function show($identifier)
    {
        $product = Product::with(['vendor', 'category', 'reviews.user'])
            ->where('id', $identifier)
            ->orWhere('slug', $identifier)
            ->where('status', 'active')
            ->firstOrFail();

        // Increment views
        $product->incrementViews();

        return response()->json([
            'success' => true,
            'product' => $product,
        ]);
    }

    /**
     * Create new product (Vendor only)
     */
    public function store(Request $request)
    {
        $user = $request->user();

        if (!$user->isVendor() && !$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Only vendors can create products',
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string',
            'sku' => 'required|string|unique:products',
            'price' => 'required|numeric|min:0',
            'compare_price' => 'nullable|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'images' => 'nullable|array',
            'brand' => 'nullable|string|max:255',
            'variants' => 'nullable|array',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
        ]);

        $validated['vendor_id'] = $user->id;
        $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(6);
        $validated['status'] = 'active';

        $product = Product::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'product' => $product->load(['vendor', 'category']),
        ], 201);
    }

    /**
     * Update product (Vendor only - own products)
     */
    public function update(Request $request, $id)
    {
        $user = $request->user();
        $product = Product::findOrFail($id);

        if (!$user->isAdmin() && $product->vendor_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized to update this product',
            ], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'category_id' => 'sometimes|exists:categories,id',
            'description' => 'sometimes|string',
            'price' => 'sometimes|numeric|min:0',
            'compare_price' => 'nullable|numeric|min:0',
            'stock_quantity' => 'sometimes|integer|min:0',
            'images' => 'nullable|array',
            'brand' => 'nullable|string|max:255',
            'variants' => 'nullable|array',
            'status' => 'sometimes|in:draft,active,archived',
        ]);

        if (isset($validated['name']) && $validated['name'] !== $product->name) {
            $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(6);
        }

        $product->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'product' => $product->load(['vendor', 'category']),
        ]);
    }

    /**
     * Delete product (Vendor only - own products)
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $product = Product::findOrFail($id);

        if (!$user->isAdmin() && $product->vendor_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized to delete this product',
            ], 403);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully',
        ]);
    }

    /**
     * Get related products
     */
    public function related($id)
    {
        $product = Product::findOrFail($id);

        $related = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('status', 'active')
            ->limit(4)
            ->get();

        return response()->json([
            'success' => true,
            'products' => $related,
        ]);
    }
}
