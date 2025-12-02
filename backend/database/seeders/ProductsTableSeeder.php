<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            // Electronics
            [
                'name' => 'Wireless Earbuds Pro',
                'description' => 'High-quality wireless earbuds with noise cancellation and 24-hour battery life.',
                'price' => 129.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Wireless+Earbuds',
                'category' => 'Electronics',
                'stock' => 50,
                'is_featured' => true,
            ],
            [
                'name' => 'Smart Watch X3',
                'description' => 'Feature-rich smartwatch with health monitoring and GPS tracking.',
                'price' => 249.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Smart+Watch',
                'category' => 'Electronics',
                'stock' => 30,
                'is_featured' => true,
            ],

            // Fashion
            [
                'name' => 'Classic Denim Jacket',
                'description' => 'Stylish denim jacket for all seasons. Available in multiple sizes.',
                'price' => 59.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Denim+Jacket',
                'category' => 'Fashion',
                'stock' => 45,
                'is_featured' => true,
            ],
            [
                'name' => 'Leather Wallet',
                'description' => 'Genuine leather wallet with multiple card slots and ID window.',
                'price' => 34.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Leather+Wallet',
                'category' => 'Fashion',
                'stock' => 100,
                'is_featured' => false,
            ],

            // Home & Living
            [
                'name' => 'Ceramic Dinner Set',
                'description' => 'Elegant 16-piece ceramic dinner set for your dining table.',
                'price' => 89.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Dinner+Set',
                'category' => 'Home',
                'stock' => 25,
                'is_featured' => true,
            ],

            // Health & Beauty
            [
                'name' => 'Essential Oil Diffuser',
                'description' => 'Aromatherapy diffuser with 7 color LED lights and auto shut-off.',
                'price' => 39.99,
                'image_url' => 'https://via.placeholder.com/300x300?text=Oil+Diffuser',
                'category' => 'Health',
                'stock' => 40,
                'is_featured' => true,
            ]
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
