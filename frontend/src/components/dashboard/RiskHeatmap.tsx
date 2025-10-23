import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getRiskHeatmapData } from '@/services/dashboard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = {
    green: '#10b981',
    amber: '#f59e0b',
    red: '#ef4444'
};

export const RiskHeatmap = () => {
    const {
        data: heatmapData,
        isLoading,
        error
    } = useQuery({
        queryKey: ['dashboard', 'risk-heatmap'],
        queryFn: getRiskHeatmapData
    });

    if (error) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Risk & Appetite</CardTitle>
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
                    <CardTitle>Risk & Appetite</CardTitle>
                </CardHeader>
                <CardContent>
                    <Skeleton className='h-48 w-full' />
                </CardContent>
            </Card>
        );
    }

    if (!heatmapData) return null;

    const chartData = [
        { name: 'Green', value: heatmapData.green, color: COLORS.green },
        { name: 'Amber', value: heatmapData.amber, color: COLORS.amber },
        { name: 'Red', value: heatmapData.red, color: COLORS.red }
    ];

    const total = heatmapData.green + heatmapData.amber + heatmapData.red;

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0];
            const percentage = ((data.value / total) * 100).toFixed(1);
            return (
                <div className='bg-background border rounded-lg p-3 shadow-md'>
                    <p className='font-medium'>{data.name} Appetite</p>
                    <p className='text-sm'>
                        {data.value} submissions ({percentage}%)
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Risk & Appetite</CardTitle>
            </CardHeader>
            <CardContent>
                <div className='h-48'>
                    <ResponsiveContainer
                        width='100%'
                        height='100%'
                    >
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx='50%'
                                cy='50%'
                                innerRadius={40}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey='value'
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.color}
                                    />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className='flex justify-center gap-6 mt-4'>
                    {chartData.map(item => (
                        <div
                            key={item.name}
                            className='flex items-center gap-2'
                        >
                            <div
                                className='w-3 h-3 rounded-full'
                                style={{ backgroundColor: item.color }}
                            />
                            <span className='text-sm font-medium'>{item.value}</span>
                            <span className='text-sm text-muted-foreground'>{item.name}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};
