<?php

namespace App\Http\Controllers;

use App\Models\Pcompatibility;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PcompatibilityController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Pcompatibilities/Index', [
            'variable_data' => Pcompatibility::paginate(10),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Pcompatibilities/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_model' => 'required|string|max:255',

        ]);

        Pcompatibility::create($validated);

        return to_route('pcompatibilities.index');
    }

        /**
     * Display the specified resource.
     */
    public function show(Pcompatibility $pcompatibility)
    {
        return Inertia::render('Pcompatibilities/Show', [
            'model' => $pcompatibility,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Pcompatibility $pcompatibility)
    {
        return Inertia::render('Pcompatibilities/Edit', [
            'model' => $pcompatibility,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pcompatibility $pcompatibility)
    {
        $validated = $request->validate([
            'vehicle_model' => 'required|string|max:255',

        ]);

        $pcompatibility->update($validated);

        return to_route('pcompatibilities.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pcompatibility $pcompatibility)
    {
        $pcompatibility->delete();

        return to_route('pcompatibilities.index');
    }
}
