<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'part_number',
        'name',
        'description',
        'purchase_price',
        'sale_price',
        'min_stock',
        'brand_id',
        'category_id',
        'supplier_id',
    ];

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    public function supplier()
    {
        return $this->belongsTo(Supplier::class);
    }

    public function pcompatibilities()
    {
        return $this->belongsToMany(Pcompatibility::class);
    }
}
