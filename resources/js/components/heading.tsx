import { cn } from '@/lib/utils';

export default function Heading({
    title,
    description,
    className,
    action,
}: {
    title: string;
    description?: string;
    className?: string;
    action?: React.ReactNode;
}) {
    if (action) {
        return (
            <div
                className={cn(
                    'mb-8 flex items-center justify-between',
                    className,
                )}
            >
                <div className="space-y-0.5">
                    <h2 className="text-2xl font-semibold tracking-tight">
                        {title}
                    </h2>
                    {description && (
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
                {action}
            </div>
        );
    }

    return (
        <div className={cn('mb-8 space-y-0.5', className)}>
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
            )}
        </div>
    );
}
