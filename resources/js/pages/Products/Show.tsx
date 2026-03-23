import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface Product {
    id: number;
    created_at: string;
    updated_at: string;
    [key: string]: any;
}

interface ShowProps {
    model: Product;
    onClose?: () => void;
}

export default function Show({ model, onClose }: ShowProps) {
    return (
        <div className="space-y-6">
                                    <div className="space-y-2">
                            <Label>Part Number</Label>
                            <div className="text-sm font-medium">{model.part_number}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Name</Label>
                            <div className="text-sm font-medium">{model.name}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <div className="text-sm font-medium">{model.description}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Purchase Price</Label>
                            <div className="text-sm font-medium">{model.purchase_price}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Sale Price</Label>
                            <div className="text-sm font-medium">{model.sale_price}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Min Stock</Label>
                            <div className="text-sm font-medium">{model.min_stock}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Brand</Label>
                            <div className="text-sm font-medium">{model.brand?.name}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Category</Label>
                            <div className="text-sm font-medium">{model.category?.nama}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Supplier</Label>
                            <div className="text-sm font-medium">{model.supplier?.name}</div>
                        </div>
                        <div className="space-y-2">
                            <Label>Daftar Kendaraan</Label>
                            <div className="text-sm font-medium">{model.pcompatibilities?.map((p: any) => p.vehicle_model).join(', ')}</div>
                        </div>
            <div className="space-y-2">
                 <Label>Created At</Label>
                 <div className="text-sm font-medium">{new Date(model.created_at).toLocaleString()}</div>
            </div>

            <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={onClose}>
                    Close
                </Button>
            </div>
        </div>
    );
}
