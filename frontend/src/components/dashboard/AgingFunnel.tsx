import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { getAgingFunnelData } from '@/services/dashboard';

const FunnelStage = ({
    label,
    count,
    total,
    color
}: {
    label: string;
    count: number;
    total: number;
    color: string;
}) => {
    const percentage = total > 0 ? (count / total) * 100 : 0;

    return (
        <div className='space-y-2'>
            <div className='flex justify-between items-center'>
                <span className='text-sm font-medium'>{label}</span>
                <span className='text-sm text-muted-foreground'>{count}</span>
            </div>
            <Progress
                value={percentage}
                className='h-2'
                style={
                    {
                        '--progress-background': color
                    } as React.CSSProperties
                }
            />
        </div>
    );
};

export const AgingFunnel = () => {
    const {
        data: funnelData,
        isLoading,
        error
    } = useQuery({
        queryKey: ['dashboard', 'aging-funnel'],
        queryFn: getAgingFunnelData
    });

    if (error) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Aging Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='flex items-center justify-center h-32'>
                        <p className='text-muted-foreground'>Failed to load data</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Aging Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='space-y-4'>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className='space-y-2'
                            >
                                <Skeleton className='h-4 w-full' />
                                <Skeleton className='h-2 w-full' />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!funnelData) return null;

    const stages = [
        { label: 'New', count: funnelData.new, color: '#3b82f6' },
        { label: 'In Review', count: funnelData.inReview, color: '#8b5cf6' },
        { label: 'RFI Sent', count: funnelData.rfiSent, color: '#f59e0b' },
        { label: 'Awaiting Approval', count: funnelData.awaitingApproval, color: '#ef4444' },
        { label: 'Quoted', count: funnelData.quoted, color: '#10b981' }
    ];

    const total = stages.reduce((sum, stage) => sum + stage.count, 0);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Aging Funnel</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
                {stages.map((stage, index) => (
                    <FunnelStage
                        key={index}
                        label={stage.label}
                        count={stage.count}
                        total={total}
                        color={stage.color}
                    />
                ))}

                <div className='pt-3 border-t'>
                    <div className='flex justify-between items-center'>
                        <span className='text-sm font-medium'>Total</span>
                        <span className='text-sm font-bold'>{total}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
