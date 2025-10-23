import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { getUtilizationMetrics } from '@/services/dashboard';
import { FileText, CheckCircle } from 'lucide-react';

export const UtilizationMetrics = () => {
    const {
        data: utilizationData,
        isLoading,
        error
    } = useQuery({
        queryKey: ['dashboard', 'utilization-metrics'],
        queryFn: getUtilizationMetrics
    });

    if (error) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Team Utilization</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='flex items-center justify-center h-48'>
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
                    <CardTitle>Team Utilization</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='space-y-4'>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className='flex items-center space-x-4'
                            >
                                <Skeleton className='h-10 w-10 rounded-full' />
                                <div className='space-y-2 flex-1'>
                                    <Skeleton className='h-4 w-1/3' />
                                    <Skeleton className='h-2 w-full' />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!utilizationData) return null;

    const getUtilizationColor = (percent: number) => {
        if (percent >= 90) return 'bg-red-500';
        if (percent >= 75) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Team Utilization</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
                {utilizationData.map(member => (
                    <div
                        key={member.userId}
                        className='flex items-center space-x-4'
                    >
                        <Avatar>
                            <AvatarImage
                                src={`/avatars/${member.userId}.jpg`}
                                alt={member.userName}
                            />
                            <AvatarFallback>{getInitials(member.userName)}</AvatarFallback>
                        </Avatar>

                        <div className='flex-1 space-y-2'>
                            <div className='flex items-center justify-between'>
                                <p className='font-medium'>{member.userName}</p>
                                <span className='text-sm text-muted-foreground'>{member.utilizationPercent}%</span>
                            </div>

                            <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                                <div className='flex items-center gap-1'>
                                    <FileText className='h-3 w-3' />
                                    <span>{member.activeSubmissions} active</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <CheckCircle className='h-3 w-3' />
                                    <span>{member.completedThisWeek} completed</span>
                                </div>
                            </div>

                            <Progress
                                value={member.utilizationPercent}
                                className='h-2'
                                style={
                                    {
                                        '--progress-background': getUtilizationColor(member.utilizationPercent)
                                    } as React.CSSProperties
                                }
                            />
                        </div>
                    </div>
                ))}

                <div className='pt-4 border-t'>
                    <div className='flex justify-between items-center text-sm'>
                        <span className='text-muted-foreground'>Team Average</span>
                        <span className='font-medium'>
                            {(
                                utilizationData.reduce((sum, m) => sum + m.utilizationPercent, 0) /
                                utilizationData.length
                            ).toFixed(1)}
                            %
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
