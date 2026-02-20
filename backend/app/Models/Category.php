<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'image',
        'product_count',
        'is_active',
        'sort_order',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Products relationship
     */
    public function products()
    {
        return $this->hasMany(Product::class);
    }

    /**
     * Get active products
     */
    public function activeProducts()
    {
        return $this->products()->where('status', 'active');
    }

    /**
     * Update product count
     */
    public function updateProductCount()
    {
        $this->product_count = $this->activeProducts()->count();
        $this->save();
    }
}
