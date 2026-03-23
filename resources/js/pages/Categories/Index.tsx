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

interface Category {
    id: number;
    created_at: string;
    updated_at: string;
    [key: string]: any;
}

interface IndexProps {
    variable_data: {
        data: Category[];
        links: any[];
        meta?: any;
    };
}

export default function Index({ variable_data }: IndexProps) {
    const [createOpen, setCreateOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Category | null>(null);
    const [viewingItem, setViewingItem] = useState<Category | null>(null);

    const breadcrumbs = [
        {
            title: 'Categories',
            href: '/categories',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />

            <div className="p-4 space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold tracking-tight">Categories</h1>

                    <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Category
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Create Category</DialogTitle>
                                <DialogDescription>
                                    Fill in the details below to create a new Category.
                                </DialogDescription>
                            </DialogHeader>
                            <Create onSuccess={() => setCreateOpen(false)} />
                        </DialogContent>
                    </Dialog>

                    <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Edit Category</DialogTitle>
                                <DialogDescription>
                                    Update the details below to edit the Category.
                                </DialogDescription>
                            </DialogHeader>
                            {editingItem && (
                                <Edit
                                    model={editingItem}
                                    onSuccess={() => setEditingItem(null)}
                                />
                            )}
                        </DialogContent>
                    </Dialog>

                    <Dialog open={!!viewingItem} onOpenChange={(open) => !open && setViewingItem(null)}>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Category Details</DialogTitle>
                                <DialogDescription>
                                    View the details of the Category.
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
                                <TableHead>Nama</TableHead>
                                <TableHead>Desciprtion</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {variable_data.data.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.id}</TableCell>
                                    <TableCell>{item.nama}</TableCell>
                                    <TableCell>{item.desciprtion}</TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="ghost" size="icon" onClick={() => setViewingItem(item)}>
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => setEditingItem(item)}>
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="text-destructive" asChild>
                                            <Link
                                                href={`/categories/${item.id}`}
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
