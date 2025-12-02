<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

// Default Laravel welcome route
Route::get('/', function () {
    return view('welcome');
});

// Test API endpoint
Route::get('/api/test', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'Backend is connected!',
        'data' => [
            'service' => 'E-Commerce API',
            'version' => '1.0',
            'timestamp' => now()
        ]
    ]);
});
