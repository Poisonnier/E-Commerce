<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create([
            'name' => 'Stylish T-Shirt',
            'description' => 'A very stylish t-shirt for all occasions.',
            'price' => 29.99,
            'category' => 'Fashion',
            'stock' => 100,
            'image_url' => 'https://via.placeholder.com/150',
            'is_featured' => true,
        ]);

        Product::create([
            'name' => 'Smartphone X',
            'description' => 'The latest smartphone with amazing features.',
            'price' => 699.00,
            'category' => 'Electronics',
            'stock' => 50,
            'image_url' => 'https://via.placeholder.com/150',
            'is_featured' => true,
        ]);

        Product::create([
            'name' => 'Comfortable Sofa',
            'description' => 'Perfect for your living room.',
            'price' => 499.50,
            'category' => 'Home',
            'stock' => 20,
            'image_url' => 'https://via.placeholder.com/150',
            'is_featured' => false,
        ]);
    }
}
