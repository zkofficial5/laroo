<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Admin User
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@luxe.com',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'status' => 'active',
        ]);

        echo "✓ Admin created: admin@luxe.com / password123\n";

        // Create Vendor Users
        $vendor1 = User::create([
            'name' => 'Elegant Boutique',
            'email' => 'vendor1@luxe.com',
            'password' => Hash::make('password123'),
            'role' => 'vendor',
            'status' => 'active',
        ]);

        $vendor2 = User::create([
            'name' => 'Tech Store',
            'email' => 'vendor2@luxe.com',
            'password' => Hash::make('password123'),
            'role' => 'vendor',
            'status' => 'active',
        ]);

        echo "✓ Vendors created\n";

        // Create Customer Users
        $customer = User::create([
            'name' => 'John Doe',
            'email' => 'customer@luxe.com',
            'password' => Hash::make('password123'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        echo "✓ Customer created: customer@luxe.com / password123\n";

        // Create Categories
        $categories = [
            ['name' => 'Electronics', 'icon' => '💻'],
            ['name' => 'Fashion', 'icon' => '👗'],
            ['name' => 'Home & Living', 'icon' => '🏠'],
            ['name' => 'Beauty & Personal Care', 'icon' => '💄'],
            ['name' => 'Sports & Outdoors', 'icon' => '⚽'],
            ['name' => 'Books & Media', 'icon' => '📚'],
            ['name' => 'Toys & Games', 'icon' => '🎮'],
            ['name' => 'Health & Wellness', 'icon' => '🏥'],
        ];

        foreach ($categories as $index => $categoryData) {
            Category::create([
                'name' => $categoryData['name'],
                'slug' => Str::slug($categoryData['name']),
                'description' => "Browse our collection of {$categoryData['name']}",
                'icon' => $categoryData['icon'],
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }

        echo "✓ Categories created\n";

        $electronicsCategory = Category::where('slug', 'electronics')->first();
        $fashionCategory = Category::where('slug', 'fashion')->first();

        // Create Sample Products
        $products = [
            // Electronics
            [
                'vendor_id' => $vendor2->id,
                'category_id' => $electronicsCategory->id,
                'name' => 'Wireless Noise Cancelling Headphones',
                'description' => 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and travelers.',
                'sku' => 'ELEC-HEAD-001',
                'price' => 299.99,
                'compare_price' => 399.99,
                'stock_quantity' => 50,
                'brand' => 'AudioTech',
                'status' => 'active',
                'is_featured' => true,
                'rating' => 4.5,
                'reviews_count' => 128,
            ],
            [
                'vendor_id' => $vendor2->id,
                'category_id' => $electronicsCategory->id,
                'name' => 'Smart Watch Pro',
                'description' => 'Advanced fitness tracking, heart rate monitor, GPS, and smartphone notifications. Water resistant up to 50 meters.',
                'sku' => 'ELEC-WATCH-001',
                'price' => 399.99,
                'compare_price' => 499.99,
                'stock_quantity' => 30,
                'brand' => 'TechWear',
                'status' => 'active',
                'is_featured' => true,
                'rating' => 4.7,
                'reviews_count' => 245,
            ],
            [
                'vendor_id' => $vendor2->id,
                'category_id' => $electronicsCategory->id,
                'name' => 'Portable Bluetooth Speaker',
                'description' => '360-degree sound, 20-hour battery, waterproof design. Perfect for outdoor adventures and pool parties.',
                'sku' => 'ELEC-SPEAK-001',
                'price' => 89.99,
                'compare_price' => 129.99,
                'stock_quantity' => 75,
                'brand' => 'SoundWave',
                'status' => 'active',
                'rating' => 4.3,
                'reviews_count' => 89,
            ],

            // Fashion
            [
                'vendor_id' => $vendor1->id,
                'category_id' => $fashionCategory->id,
                'name' => 'Designer Leather Handbag',
                'description' => 'Genuine Italian leather handbag with elegant design. Multiple compartments, adjustable strap, and premium hardware.',
                'sku' => 'FASH-BAG-001',
                'price' => 249.99,
                'compare_price' => 349.99,
                'stock_quantity' => 25,
                'brand' => 'LuxeLeather',
                'status' => 'active',
                'is_featured' => true,
                'rating' => 4.8,
                'reviews_count' => 156,
            ],
            [
                'vendor_id' => $vendor1->id,
                'category_id' => $fashionCategory->id,
                'name' => 'Classic Denim Jacket',
                'description' => 'Timeless denim jacket with modern fit. Made from premium denim fabric with comfortable stretch.',
                'sku' => 'FASH-JACK-001',
                'price' => 89.99,
                'compare_price' => 129.99,
                'stock_quantity' => 60,
                'brand' => 'UrbanStyle',
                'status' => 'active',
                'rating' => 4.4,
                'reviews_count' => 78,
            ],
            [
                'vendor_id' => $vendor1->id,
                'category_id' => $fashionCategory->id,
                'name' => 'Premium Silk Scarf',
                'description' => '100% pure silk scarf with elegant pattern. Perfect accessory for any outfit. Hand-rolled edges.',
                'sku' => 'FASH-SCARF-001',
                'price' => 79.99,
                'stock_quantity' => 40,
                'brand' => 'SilkElegance',
                'status' => 'active',
                'rating' => 4.6,
                'reviews_count' => 92,
            ],
        ];

        foreach ($products as $productData) {
            $productData['slug'] = Str::slug($productData['name']) . '-' . Str::random(6);
            $productData['images'] = [
                'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
            ];
            Product::create($productData);
        }

        echo "✓ Sample products created\n";
        echo "\n";
        echo "========================================\n";
        echo "Database seeded successfully!\n";
        echo "========================================\n";
        echo "\n";
        echo "Test Accounts:\n";
        echo "Admin: admin@luxe.com / password123\n";
        echo "Vendor: vendor1@luxe.com / password123\n";
        echo "Vendor: vendor2@luxe.com / password123\n";
        echo "Customer: customer@luxe.com / password123\n";
        echo "\n";
    }
}
