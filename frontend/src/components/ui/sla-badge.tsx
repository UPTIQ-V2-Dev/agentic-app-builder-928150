import { Badge } from '@/components/ui/badge';
import { Clock, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SLAStatus } from '@/types/underwriting';

interface SLABadgeProps {
    status: SLAStatus;
    hoursRemaining?: number;
    className?: string;
}

export const SLABadge = ({ status, hoursRemaining, className }: SLABadgeProps) => {
    const config = {
        ON_TIME: {
            label: 'On Time',
            className: 'bg-green-500 hover:bg-green-600 text-white',
            icon: Clock
        },
        AT_RISK: {
            label: 'At Risk',
            className: 'bg-yellow-500 hover:bg-yellow-600 text-white',
            icon: AlertTriangle
        },
        OVERDUE: {
            label: 'Overdue',
            className: 'bg-red-500 hover:bg-red-600 text-white',
            icon: AlertTriangle
        }
    };

    const { label, className: badgeClassName, icon: Icon } = config[status];

    const displayText =
        hoursRemaining !== undefined && hoursRemaining > 0 ? `${Math.round(hoursRemaining * 10) / 10}h` : label;

    return (
        <Badge
            variant='secondary'
            className={cn('gap-1', badgeClassName, className)}
        >
            <Icon className='h-3 w-3' />
            {displayText}
        </Badge>
    );
};
