<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pcompatibility extends Model
{
    protected $fillable = [
        'vehicle_model',
    ];

    public function products()
    {
        return $this->belongsToMany(Product::class);
    }
}
