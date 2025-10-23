import { useQuery } from '@tanstack/react-query';
import { MyQueue } from '@/components/dashboard/MyQueue';
import { RiskHeatmap } from '@/components/dashboard/RiskHeatmap';
import { AgingFunnel } from '@/components/dashboard/AgingFunnel';
import { ExceptionRadar } from '@/components/dashboard/ExceptionRadar';
import { UtilizationMetrics } from '@/components/dashboard/UtilizationMetrics';
import { MetricWidget } from '@/components/ui/metric-widget';
import { Skeleton } from '@/components/ui/skeleton';
import { getDashboardMetrics } from '@/services/dashboard';
import { FileText, Clock, CheckCircle, TrendingUp, Target } from 'lucide-react';

const MetricsOverview = () => {
    const { data: metrics, isLoading } = useQuery({
        queryKey: ['dashboard', 'metrics'],
        queryFn: getDashboardMetrics
    });

    if (isLoading) {
        return (
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-5'>
                {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton
                        key={i}
                        className='h-32'
                    />
                ))}
            </div>
        );
    }

    if (!metrics) return null;

    return (
        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-5'>
            <MetricWidget
                title='My Queue'
                value={metrics.myQueueCount}
                icon={FileText}
                change={{ value: 12, period: 'last week' }}
                trend='up'
            />

            <MetricWidget
                title='Overdue Items'
                value={metrics.overdueCount}
                icon={Clock}
                change={{ value: -25, period: 'yesterday' }}
                trend='down'
            />

            <MetricWidget
                title='Quoted Today'
                value={metrics.quotedToday}
                icon={CheckCircle}
                change={{ value: 8, period: 'yesterday' }}
                trend='up'
            />

            <MetricWidget
                title='Avg TAT (days)'
                value={metrics.avgTurnaroundTime.toFixed(1)}
                icon={TrendingUp}
                change={{ value: -15, period: 'last month' }}
                trend='down'
            />

            <MetricWidget
                title='SLA Compliance'
                value={`${metrics.slaComplianceRate}%`}
                icon={Target}
                change={{ value: 3, period: 'last month' }}
                trend='up'
            />
        </div>
    );
};

export const DashboardPage = () => {
    return (
        <div className='flex-1 space-y-6 p-6'>
            {/* Header */}
            <div>
                <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
                <p className='text-muted-foreground'>Overview of your submission queue and team performance</p>
            </div>

            {/* Metrics Overview */}
            <MetricsOverview />

            {/* Main Dashboard Grid */}
            <div className='grid gap-6 lg:grid-cols-3'>
                {/* Left Column - My Queue (2/3 width) */}
                <div className='lg:col-span-2 space-y-6'>
                    <MyQueue />
                </div>

                {/* Right Column - Summary Widgets (1/3 width) */}
                <div className='space-y-6'>
                    <RiskHeatmap />
                    <AgingFunnel />
                </div>
            </div>

            {/* Bottom Section */}
            <div className='grid gap-6 lg:grid-cols-2'>
                <ExceptionRadar />
                <UtilizationMetrics />
            </div>
        </div>
    );
};
