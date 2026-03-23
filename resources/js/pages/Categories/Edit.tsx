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
        put(`/categories/${model.id}`, {
            onSuccess: () => {
                onSuccess?.();
            },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                            <Label htmlFor="nama">Nama</Label>
                            <Input
                                id="nama"
                                type="text"
                                value={data.nama}
                                onChange={(e) => setData('nama', e.target.value)}
                                required
                            />
                            {errors.nama && <div className="text-sm text-destructive">{errors.nama}</div>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="desciprtion">Desciprtion</Label>
                            <Input
                                id="desciprtion"
                                type="text"
                                value={data.desciprtion}
                                onChange={(e) => setData('desciprtion', e.target.value)}
                                required
                            />
                            {errors.desciprtion && <div className="text-sm text-destructive">{errors.desciprtion}</div>}
                        </div>

            <div className="flex justify-end gap-4">
                <Button type="submit" disabled={processing}>
                    Update Category
                </Button>
            </div>
        </form>
    );
}
