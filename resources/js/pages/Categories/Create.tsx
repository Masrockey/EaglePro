import { FormEventHandler } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CreateProps {
    onSuccess?: () => void;
}

export default function Create({ onSuccess }: CreateProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nama: '',
        desciprtion: '',

    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/categories', {
            onSuccess: () => {
                reset();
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
                    Save Category
                </Button>
            </div>
        </form>
    );
}
