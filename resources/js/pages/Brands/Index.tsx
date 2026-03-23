import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Trash2, Pencil, Eye } from 'lucide-react';
import Create from './Create';
import Edit from './Edit';
import Show from './Show';

interface Brand {
    id: number;
    created_at: string;
    updated_at: string;
    [key: string]: any;
}

interface IndexProps {
    variable_data: {
        data: Brand[];
        links: any[];
        meta?: any;
    };
    suppliers: any[];
}

export default function Index({ variable_data, suppliers }: IndexProps) {
    const [createOpen, setCreateOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Brand | null>(null);
    const [viewingItem, setViewingItem] = useState<Brand | null>(null);

    const breadcrumbs = [
        {
            title: 'Brands',
            href: '/brands',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Brands" />

            <div className="p-4 space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold tracking-tight">Brands</h1>

                    <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Brand
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Create Brand</DialogTitle>
                                <DialogDescription>
                                    Fill in the details below to create a new Brand.
                                </DialogDescription>
                            </DialogHeader>
                            <Create onSuccess={() => setCreateOpen(false)} suppliers={suppliers} />
                        </DialogContent>
                    </Dialog>

                    <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Edit Brand</DialogTitle>
                                <DialogDescription>
                                    Update the details below to edit the Brand.
                                </DialogDescription>
                            </DialogHeader>
                            {editingItem && (
                                <Edit
                                    model={editingItem}
                                    onSuccess={() => setEditingItem(null)}
                                    suppliers={suppliers}
                                />
                            )}
                        </DialogContent>
                    </Dialog>

                    <Dialog open={!!viewingItem} onOpenChange={(open) => !open && setViewingItem(null)}>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Brand Details</DialogTitle>
                                <DialogDescription>
                                    View the details of the Brand.
                                </DialogDescription>
                            </DialogHeader>
                            {viewingItem && (
                                <Show
                                    model={viewingItem}
                                    onClose={() => setViewingItem(null)}
                                />
                            )}
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Supplier</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {variable_data.data.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.id}</TableCell>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.description}</TableCell>
                                    <TableCell>{item.supplier?.name}</TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="ghost" size="icon" onClick={() => setViewingItem(item)}>
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => setEditingItem(item)}>
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="text-destructive" asChild>
                                            <Link
                                                href={`/brands/${item.id}`}
                                                method="delete"
                                                as="button"
                                                preserveScroll
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}
