import { BookOpen, Folder, LayoutGrid } from 'lucide-react';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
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
