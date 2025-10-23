import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricWidgetProps {
    title: string;
    value: string | number;
    change?: {
        value: number;
        period: string;
    };
    icon?: LucideIcon;
    className?: string;
    trend?: 'up' | 'down' | 'neutral';
}

export const MetricWidget = ({ title, value, change, icon: Icon, className, trend = 'neutral' }: MetricWidgetProps) => {
    const trendColor = {
        up: 'text-green-600',
        down: 'text-red-600',
        neutral: 'text-muted-foreground'
    };

    return (
        <Card className={className}>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>{title}</CardTitle>
                {Icon && <Icon className='h-4 w-4 text-muted-foreground' />}
            </CardHeader>
            <CardContent>
                <div className='text-2xl font-bold'>{value}</div>
                {change && (
                    <p className={cn('text-xs mt-1', trendColor[trend])}>
                        {change.value > 0 ? '+' : ''}
                        {change.value}% from {change.period}
                    </p>
                )}
            </CardContent>
        </Card>
    );
};
