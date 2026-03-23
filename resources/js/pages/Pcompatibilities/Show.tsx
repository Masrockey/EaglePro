import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface Pcompatibility {
    id: number;
    created_at: string;
    updated_at: string;
    [key: string]: any;
}

interface ShowProps {
    model: Pcompatibility;
    onClose?: () => void;
}

export default function Show({ model, onClose }: ShowProps) {
    return (
        <div className="space-y-6">
                                    <div className="space-y-2">
                            <Label>Vehicle Model</Label>
                            <div className="text-sm font-medium">{model.vehicle_model}</div>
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
