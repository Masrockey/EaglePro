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
}

export default function Edit({ model, onSuccess }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        ...model,
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/suppliers/${model.id}`, {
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
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                                id="phone"
                                type="number"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                required
                            />
                            {errors.phone && <div className="text-sm text-destructive">{errors.phone}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                                id="address"
                                type="text"
                                value={data.address}
                                onChange={(e) => setData('address', e.target.value)}
                                required
                            />
                            {errors.address && <div className="text-sm text-destructive">{errors.address}</div>}
                        </div>

            <div className="flex justify-end gap-4">
                <Button type="submit" disabled={processing}>
                    Update Supplier
                </Button>
            </div>
        </form>
    );
}
