import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { AppetiteLevel } from '@/types/underwriting';

interface AppetiteChipProps {
    level: AppetiteLevel;
    className?: string;
}

export const AppetiteChip = ({ level, className }: AppetiteChipProps) => {
    const config = {
        GREEN: {
            label: 'Green',
            className: 'bg-green-500 hover:bg-green-600 text-white'
        },
        AMBER: {
            label: 'Amber',
            className: 'bg-yellow-500 hover:bg-yellow-600 text-white'
        },
        RED: {
            label: 'Red',
            className: 'bg-red-500 hover:bg-red-600 text-white'
        }
    };

    const { label, className: chipClassName } = config[level];

    return (
        <Badge
            variant='secondary'
            className={cn(chipClassName, className)}
        >
            {label}
        </Badge>
    );
};
