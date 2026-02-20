<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    /**
     * Get user's addresses
     */
    public function index(Request $request)
    {
        $user = $request->user();

        $addresses = Address::where('user_id', $user->id)
            ->orderBy('is_default', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'addresses' => $addresses,
        ]);
    }

    /**
     * Get single address
     */
    public function show(Request $request, $id)
    {
        $user = $request->user();

        $address = Address::where('user_id', $user->id)
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'address' => $address,
        ]);
    }

    /**
     * Create new address
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'label' => 'required|string|max:255',
            'type' => 'required|in:home,office,other',
            'full_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'address_line1' => 'required|string|max:255',
            'address_line2' => 'nullable|string|max:255',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
            'postal_code' => 'required|string|max:20',
            'country' => 'required|string|max:100',
            'is_default' => 'boolean',
        ]);

        $user = $request->user();
        $validated['user_id'] = $user->id;

        $address = Address::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Address added successfully',
            'address' => $address,
        ], 201);
    }

    /**
     * Update address
     */
    public function update(Request $request, $id)
    {
        $user = $request->user();
        $address = Address::where('user_id', $user->id)->findOrFail($id);

        $validated = $request->validate([
            'label' => 'sometimes|string|max:255',
            'type' => 'sometimes|in:home,office,other',
            'full_name' => 'sometimes|string|max:255',
            'phone' => 'sometimes|string|max:20',
            'address_line1' => 'sometimes|string|max:255',
            'address_line2' => 'nullable|string|max:255',
            'city' => 'sometimes|string|max:100',
            'state' => 'sometimes|string|max:100',
            'postal_code' => 'sometimes|string|max:20',
            'country' => 'sometimes|string|max:100',
            'is_default' => 'boolean',
        ]);

        $address->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Address updated successfully',
            'address' => $address,
        ]);
    }

    /**
     * Delete address
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $address = Address::where('user_id', $user->id)->findOrFail($id);

        $address->delete();

        return response()->json([
            'success' => true,
            'message' => 'Address deleted successfully',
        ]);
    }

    /**
     * Set default address
     */
    public function setDefault(Request $request, $id)
    {
        $user = $request->user();
        $address = Address::where('user_id', $user->id)->findOrFail($id);

        // Unset all other defaults
        Address::where('user_id', $user->id)
            ->update(['is_default' => false]);

        // Set this as default
        $address->is_default = true;
        $address->save();

        return response()->json([
            'success' => true,
            'message' => 'Default address updated',
            'address' => $address,
        ]);
    }
}
