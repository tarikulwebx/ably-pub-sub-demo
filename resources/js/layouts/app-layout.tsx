import { useAppearance } from '@/hooks/use-appearance';
import AppLayoutTemplate from '@/layouts/app/app-header-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import { toast, Toaster } from 'sonner';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => {
    const { flash } = usePage<SharedData>().props;
    const { appearance } = useAppearance();

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success, {
                onAutoClose: () => router.reload({ only: ['flash'] }),
                onDismiss: () => router.reload({ only: ['flash'] }),
                duration: 3000,
            });
        }

        if (flash?.error) {
            toast.error(flash.error, {
                onAutoClose: () => router.reload({ only: ['flash'] }),
                onDismiss: () => router.reload({ only: ['flash'] }),
                duration: 3000,
            });
        }
    }, [flash]);

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
            {children}
            <Toaster
                richColors
                position="top-right"
                theme={appearance as 'light' | 'dark'}
            />
        </AppLayoutTemplate>
    );
};
