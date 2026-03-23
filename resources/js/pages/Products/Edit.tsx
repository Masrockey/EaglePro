import { FormEventHandler } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface EditProps {
    model: {
        id: number;
        [key: string]: any;
    };
    onSuccess?: () => void;
    brands: any[];
    categories: any[];
    suppliers: any[];
    pcompatibilities: any[];
}

export default function Edit({ model, onSuccess, brands, categories, suppliers, pcompatibilities }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        part_number: model.part_number || '',
        name: model.name || '',
        description: model.description || '',
        purchase_price: model.purchase_price || '',
        sale_price: model.sale_price || '',
        min_stock: model.min_stock || '',
        brand_id: model.brand_id || '',
        category_id: model.category_id || '',
        supplier_id: model.supplier_id || '',
        pcompatibilities: model.pcompatibilities ? model.pcompatibilities.map((p: any) => p.id) : [] as number[],
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/products/${model.id}`, {
            onSuccess: () => {
                onSuccess?.();
            },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                            <Label htmlFor="part_number">Part Number</Label>
                            <Input
                                id="part_number"
                                type="text"
                                value={data.part_number}
                                onChange={(e) => setData('part_number', e.target.value)}
                                required
                            />
                            {errors.part_number && <div className="text-sm text-destructive">{errors.part_number}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            {errors.name && <div className="text-sm text-destructive">{errors.name}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                type="text"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                required
                            />
                            {errors.description && <div className="text-sm text-destructive">{errors.description}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="purchase_price">Purchase Price</Label>
                            <Input
                                id="purchase_price"
                                type="number"
                                value={data.purchase_price}
                                onChange={(e) => setData('purchase_price', e.target.value)}
                                required
                            />
                            {errors.purchase_price && <div className="text-sm text-destructive">{errors.purchase_price}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="sale_price">Sale Price</Label>
                            <Input
                                id="sale_price"
                                type="number"
                                value={data.sale_price}
                                onChange={(e) => setData('sale_price', e.target.value)}
                                required
                            />
                            {errors.sale_price && <div className="text-sm text-destructive">{errors.sale_price}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="min_stock">Min Stock</Label>
                            <Input
                                id="min_stock"
                                type="number"
                                value={data.min_stock}
                                onChange={(e) => setData('min_stock', e.target.value)}
                                required
                            />
                            {errors.min_stock && <div className="text-sm text-destructive">{errors.min_stock}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="brand_id">Brand</Label>
                            <select id="brand_id" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" value={data.brand_id} onChange={(e) => setData('brand_id', e.target.value)} required>
                                <option value="">Select Brand</option>
                                {brands.map(brand => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
                            </select>
                            {errors.brand_id && <div className="text-sm text-destructive">{errors.brand_id}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category_id">Category</Label>
                            <select id="category_id" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" value={data.category_id} onChange={(e) => setData('category_id', e.target.value)} required>
                                <option value="">Select Category</option>
                                {categories.map(category => <option key={category.id} value={category.id}>{category.nama}</option>)}
                            </select>
                            {errors.category_id && <div className="text-sm text-destructive">{errors.category_id}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="supplier_id">Supplier</Label>
                            <select id="supplier_id" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" value={data.supplier_id} onChange={(e) => setData('supplier_id', e.target.value)} required>
                                <option value="">Select Supplier</option>
                                {suppliers.map(supplier => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}
                            </select>
                            {errors.supplier_id && <div className="text-sm text-destructive">{errors.supplier_id}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label>Daftar Kendaraan</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full justify-between font-normal">
                                        {data.pcompatibilities.length > 0 
                                            ? `${data.pcompatibilities.length} kendaraan dipilih`
                                            : "Pilih Kendaraan"}
                                        <ChevronDown className="h-4 w-4 opacity-50" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 max-h-64 overflow-y-auto">
                                    {pcompatibilities.length > 0 ? (
                                        pcompatibilities.map((pc: any) => (
                                            <DropdownMenuCheckboxItem
                                                key={pc.id}
                                                checked={data.pcompatibilities.includes(pc.id)}
                                                onSelect={(e) => e.preventDefault()}
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setData('pcompatibilities', [...data.pcompatibilities, pc.id]);
                                                    } else {
                                                        setData('pcompatibilities', data.pcompatibilities.filter((id: number) => id !== pc.id));
                                                    }
                                                }}
                                            >
                                                {pc.vehicle_model}
                                            </DropdownMenuCheckboxItem>
                                        ))
                                    ) : (
                                        <div className="p-2 text-sm text-center text-muted-foreground">
                                            Belum ada daftar kendaraan.
                                        </div>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

            <div className="flex justify-end gap-4">
                <Button type="submit" disabled={processing}>
                    Update Product
                </Button>
            </div>
        </form>
    );
}
