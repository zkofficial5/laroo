<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'session_id',
    ];

    /**
     * User relationship
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Cart items relationship
     */
    public function items()
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Get cart subtotal
     */
    public function getSubtotal(): float
    {
        return $this->items->sum(function ($item) {
            return $item->product->price * $item->quantity;
        });
    }

    /**
     * Get total items count
     */
    public function getTotalItems(): int
    {
        return $this->items->sum('quantity');
    }

    /**
     * Clear cart
     */
    public function clear()
    {
        $this->items()->delete();
    }

    /**
     * Add or update item
     */
    public function addItem($productId, $quantity = 1, $variantDetails = null)
    {
        $item = $this->items()->where('product_id', $productId)->first();

        if ($item) {
            $item->quantity += $quantity;
            $item->save();
        } else {
            $this->items()->create([
                'product_id' => $productId,
                'quantity' => $quantity,
                'variant_details' => $variantDetails,
            ]);
        }
    }

    /**
     * Remove item
     */
    public function removeItem($itemId)
    {
        $this->items()->where('id', $itemId)->delete();
    }

    /**
     * Update item quantity
     */
    public function updateItemQuantity($itemId, $quantity)
    {
        $item = $this->items()->find($itemId);
        if ($item) {
            $item->quantity = $quantity;
            $item->save();
        }
    }
}
