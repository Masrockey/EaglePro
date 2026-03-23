<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Products/Index', [
            'variable_data' => Product::with(['brand', 'category', 'supplier', 'pcompatibilities'])->paginate(10),
            'brands' => \App\Models\Brand::all(),
            'categories' => \App\Models\Category::all(),
            'suppliers' => \App\Models\Supplier::all(),
            'pcompatibilities' => \App\Models\Pcompatibility::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Products/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'part_number' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:255',
            'purchase_price' => 'required|integer',
            'sale_price' => 'required|integer',
            'min_stock' => 'required|integer',
            'brand_id' => 'required|exists:brands,id',
            'category_id' => 'required|exists:categories,id',
            'supplier_id' => 'required|exists:suppliers,id',
            'pcompatibilities' => 'nullable|array',
            'pcompatibilities.*' => 'exists:pcompatibilities,id',
        ]);

        $product = Product::create($request->except('pcompatibilities'));
        
        if ($request->has('pcompatibilities') && is_array($request->pcompatibilities)) {
            $product->pcompatibilities()->sync($request->pcompatibilities);
        }

        return to_route('products.index');
    }

        /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return Inertia::render('Products/Show', [
            'model' => $product,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return Inertia::render('Products/Edit', [
            'model' => $product,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'part_number' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:255',
            'purchase_price' => 'required|integer',
            'sale_price' => 'required|integer',
            'min_stock' => 'required|integer',
            'brand_id' => 'required|exists:brands,id',
            'category_id' => 'required|exists:categories,id',
            'supplier_id' => 'required|exists:suppliers,id',
            'pcompatibilities' => 'nullable|array',
            'pcompatibilities.*' => 'exists:pcompatibilities,id',
        ]);

        $product->update($request->except('pcompatibilities'));

        if ($request->has('pcompatibilities') && is_array($request->pcompatibilities)) {
            $product->pcompatibilities()->sync($request->pcompatibilities);
        } else {
            $product->pcompatibilities()->detach();
        }

        return to_route('products.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();

        return to_route('products.index');
    }
}
