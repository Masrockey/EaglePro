<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__.'/settings.php';

Route::resource('categories', App\Http\Controllers\CategoryController::class);

Route::resource('suppliers', App\Http\Controllers\SupplierController::class);

Route::resource('brands', App\Http\Controllers\BrandController::class);

Route::resource('products', App\Http\Controllers\ProductController::class);

Route::resource('pcompatibilities', App\Http\Controllers\PcompatibilityController::class);
