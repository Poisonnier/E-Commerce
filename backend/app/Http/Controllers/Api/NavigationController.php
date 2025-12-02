<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NavigationController extends Controller
{
    public function getCategories()
    {
        $categories = [
            ['id' => 1, 'name' => 'Fashion', 'slug' => 'fashion', 'icon' => 'tshirt'],
            ['id' => 2, 'name' => 'Electronics', 'slug' => 'electronics', 'icon' => 'mobile-alt'],
            ['id' => 3, 'name' => 'Home', 'slug' => 'home', 'icon' => 'home'],
            ['id' => 4, 'name' => 'Health', 'slug' => 'health', 'icon' => 'heartbeat'],
            ['id' => 5, 'name' => 'Beauty', 'slug' => 'beauty', 'icon' => 'spa'],
            ['id' => 6, 'name' => 'Sports', 'slug' => 'sports', 'icon' => 'futbol'],
            ['id' => 7, 'name' => 'Books', 'slug' => 'books', 'icon' => 'book'],
            ['id' => 8, 'name' => 'Toys', 'slug' => 'toys', 'icon' => 'gamepad'],
        ];

        return response()->json([
            'status' => 'success',
            'data' => $categories
        ]);
    }

    public function getNavigation()
    {
        $navigation = [
            [
                'title' => 'Home',
                'url' => '/',
                'icon' => 'home',
                'requiresAuth' => false
            ],
            [
                'title' => 'Categories',
                'url' => '/categories',
                'icon' => 'th-large',
                'requiresAuth' => false
            ],
            [
                'title' => 'Search',
                'url' => '/search',
                'icon' => 'search',
                'requiresAuth' => false
            ],
            [
                'title' => 'Account',
                'url' => '/account',
                'icon' => 'user',
                'requiresAuth' => true
            ],
            [
                'title' => 'Cart',
                'url' => '/cart',
                'icon' => 'shopping-cart',
                'requiresAuth' => false
            ]
        ];

        return response()->json([
            'status' => 'success',
            'data' => $navigation
        ]);
    }
}