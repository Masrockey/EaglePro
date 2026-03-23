import { BookOpen, Folder, LayoutGrid, Presentation, BookMarked, Building2, Tags, Package, Car } from 'lucide-react';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: Presentation,
    },
    {
        title: 'Products',
        href: '/products',
        icon: Package,
    },
    {
        title: 'Kategori',
        href: '/categories',
        icon: BookMarked,
    },
    {
        title: 'Supplier',
        href: '/suppliers',
        icon: Building2,
    },
    {
        title: 'Brands',
        href: '/brands',
        icon: Tags,
    },
    {
        title: 'Daftar Kendaraan',
        href: '/pcompatibilities',
        icon: Car,
    },
];

export const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/Masrockey/EaglePro',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://github.com/Masrockey/EaglePro#usage',
        icon: BookOpen,
    },
];
