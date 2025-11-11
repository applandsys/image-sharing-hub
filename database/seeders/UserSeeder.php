<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Tarique Modsharraf',
            'email' => 'applandsys@gmail.com',
            'password' => Hash::make('123456'),
        ]);

        User::factory()->count(10)->create(); // optional: create 10 random users if factory exists
    }
}
