import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { getExceptionData } from '@/services/dashboard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

export const ExceptionRadar = () => {
    const {
        data: exceptionData,
        isLoading,
        error
    } = useQuery({
        queryKey: ['dashboard', 'exception-data'],
        queryFn: getExceptionData
    });

    if (error) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Exception Radar</CardTitle>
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
                    <CardTitle>Exception Radar</CardTitle>
                </CardHeader>
                <CardContent>
                    <Skeleton className='h-48 w-full mb-4' />
                    <div className='space-y-2'>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Skeleton
                                key={i}
                                className='h-8 w-full'
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!exceptionData) return null;

    const chartData = exceptionData.map(item => ({
        name: item.type,
        count: item.count,
        severity: item.severity
    }));

    const getSeverityConfig = (severity: string) => {
        switch (severity) {
            case 'HIGH':
                return {
                    color: '#ef4444',
                    icon: AlertTriangle,
                    badgeClass: 'bg-red-100 text-red-800'
                };
            case 'MEDIUM':
                return {
                    color: '#f59e0b',
                    icon: AlertCircle,
                    badgeClass: 'bg-yellow-100 text-yellow-800'
                };
            case 'LOW':
                return {
                    color: '#3b82f6',
                    icon: Info,
                    badgeClass: 'bg-blue-100 text-blue-800'
                };
            default:
                return {
                    color: '#6b7280',
                    icon: Info,
                    badgeClass: 'bg-gray-100 text-gray-800'
                };
        }
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className='bg-background border rounded-lg p-3 shadow-md'>
                    <p className='font-medium'>{label}</p>
                    <p className='text-sm'>
                        {data.count} exceptions • {data.severity} severity
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Exception Radar</CardTitle>
            </CardHeader>
            <CardContent>
                {/* Chart */}
                <div className='h-48 mb-6'>
                    <ResponsiveContainer
                        width='100%'
                        height='100%'
                    >
                        <BarChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray='3 3' />
                            <XAxis
                                dataKey='name'
                                angle={-45}
                                textAnchor='end'
                                height={80}
                                fontSize={12}
                            />
                            <YAxis />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar
                                dataKey='count'
                                fill='#3b82f6'
                                radius={[2, 2, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Exception List */}
                <div className='space-y-3'>
                    <h4 className='text-sm font-medium'>Top Exception Types</h4>
                    {exceptionData.slice(0, 5).map((exception, index) => {
                        const config = getSeverityConfig(exception.severity);
                        const Icon = config.icon;

                        return (
                            <div
                                key={index}
                                className='flex items-center justify-between p-3 bg-muted/50 rounded-lg'
                            >
                                <div className='flex items-center gap-3'>
                                    <Icon
                                        className='h-4 w-4'
                                        style={{ color: config.color }}
                                    />
                                    <div>
                                        <p className='font-medium'>{exception.type}</p>
                                        <p className='text-sm text-muted-foreground'>
                                            {exception.count} submissions affected
                                        </p>
                                    </div>
                                </div>
                                <Badge
                                    variant='secondary'
                                    className={config.badgeClass}
                                >
                                    {exception.severity}
                                </Badge>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
};
