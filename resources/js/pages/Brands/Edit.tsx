import { FormEventHandler } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface EditProps {
    model: {
        id: number;
        [key: string]: any;
    };
    onSuccess?: () => void;
    suppliers: any[];
}

export default function Edit({ model, onSuccess, suppliers }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        ...model,
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/brands/${model.id}`, {
            onSuccess: () => {
                onSuccess?.();
            },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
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
                            <Label htmlFor="supplier_id">Supplier</Label>
                            <select id="supplier_id" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" value={data.supplier_id} onChange={(e) => setData('supplier_id', e.target.value)} required>
                                <option value="">Select Supplier</option>
                                {suppliers.map(supplier => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}
                            </select>
                            {errors.supplier_id && <div className="text-sm text-destructive">{errors.supplier_id}</div>}
                        </div>

            <div className="flex justify-end gap-4">
                <Button type="submit" disabled={processing}>
                    Update Brand
                </Button>
            </div>
        </form>
    );
}
