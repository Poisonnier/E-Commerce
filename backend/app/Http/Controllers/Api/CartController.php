<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;

class CartController extends Controller
{
    public function getCart(Request $request)
    {
        $cart = $request->session()->get('cart', []);
        return response()->json([
            'status' => 'success',
            'data' => $cart
        ]);
    }

    public function addToCart(Request $request, $productId)
    {
        $product = Product::findOrFail($productId);
        $cart = $request->session()->get('cart', []);
        
        if (isset($cart[$productId])) {
            $cart[$productId]['quantity']++;
        } else {
            $cart[$productId] = [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'quantity' => 1,
                'image' => $product->image
            ];
        }

        $request->session()->put('cart', $cart);
        
        return response()->json([
            'status' => 'success',
            'data' => $cart
        ]);
    }

    public function removeFromCart(Request $request, $productId)
    {
        $cart = $request->session()->get('cart', []);
        
        if (isset($cart[$productId])) {
            unset($cart[$productId]);
            $request->session()->put('cart', $cart);
        }

        return response()->json([
            'status' => 'success',
            'data' => $cart
        ]);
    }
}