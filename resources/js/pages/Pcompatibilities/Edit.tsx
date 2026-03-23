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
        put(`/pcompatibilities/${model.id}`, {
            onSuccess: () => {
                onSuccess?.();
            },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                            <Label htmlFor="vehicle_model">Vehicle Model</Label>
                            <Input
                                id="vehicle_model"
                                type="text"
                                value={data.vehicle_model}
                                onChange={(e) => setData('vehicle_model', e.target.value)}
                                required
                            />
                            {errors.vehicle_model && <div className="text-sm text-destructive">{errors.vehicle_model}</div>}
                        </div>

            <div className="flex justify-end gap-4">
                <Button type="submit" disabled={processing}>
                    Sekesaikan Edit
                </Button>
            </div>
        </form>
    );
}
