interface BadgeProps {
    status: string;
}

export function Badge({ status }: BadgeProps) {
    const styles: Record<string, string> = {
        pending: 'bg-amber-500/15 text-amber-500',
        processing: 'bg-blue-500/15 text-blue-500',
        completed: 'bg-green-500/15 text-green-500',
        failed: 'bg-red-500/15 text-red-500',
    };

    return (
        <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full ${styles[status] || styles.pending}`}>
            {status}
        </span>
    );
}
