import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { AppetiteChip } from '@/components/ui/appetite-chip';
import { SLABadge } from '@/components/ui/sla-badge';
import { getMyQueue } from '@/services/dashboard';
import { Building2, Calendar, DollarSign, ExternalLink, User } from 'lucide-react';
import { format } from 'date-fns';
import type { Submission } from '@/types/underwriting';

const SubmissionCard = ({ submission }: { submission: Submission }) => {
    const priorityColors = {
        LOW: 'bg-slate-100 text-slate-800',
        MEDIUM: 'bg-blue-100 text-blue-800',
        HIGH: 'bg-orange-100 text-orange-800',
        CRITICAL: 'bg-red-100 text-red-800'
    };

    return (
        <Card className='hover:shadow-md transition-shadow cursor-pointer'>
            <CardHeader className='pb-3'>
                <div className='flex items-start justify-between'>
                    <div className='space-y-1'>
                        <div className='flex items-center gap-2'>
                            <h3 className='font-semibold text-lg'>{submission.insuredName}</h3>
                            <Link to={`/workspace/${submission.id}`}>
                                <Button
                                    variant='ghost'
                                    size='sm'
                                    className='h-6 w-6 p-0'
                                >
                                    <ExternalLink className='h-3 w-3' />
                                </Button>
                            </Link>
                        </div>
                        <p className='text-sm text-muted-foreground'>{submission.id}</p>
                    </div>
                    <div className='flex flex-col items-end gap-2'>
                        <AppetiteChip level={submission.appetiteLevel} />
                        <SLABadge
                            status={submission.slaStatus}
                            hoursRemaining={submission.slaHoursRemaining}
                        />
                    </div>
                </div>
            </CardHeader>

            <CardContent className='space-y-4'>
                {/* Key Details */}
                <div className='grid grid-cols-2 gap-4 text-sm'>
                    <div className='flex items-center gap-2'>
                        <Building2 className='h-4 w-4 text-muted-foreground' />
                        <span>
                            {submission.lob} • {submission.state}
                        </span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Calendar className='h-4 w-4 text-muted-foreground' />
                        <span>{format(new Date(submission.effectiveDate), 'MMM dd, yyyy')}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <User className='h-4 w-4 text-muted-foreground' />
                        <span>{submission.brokerName}</span>
                    </div>
                    {submission.totalInsuredValue && (
                        <div className='flex items-center gap-2'>
                            <DollarSign className='h-4 w-4 text-muted-foreground' />
                            <span>${(submission.totalInsuredValue / 1000000).toFixed(1)}M TIV</span>
                        </div>
                    )}
                </div>

                {/* Status and Priority */}
                <div className='flex items-center gap-2'>
                    <Badge variant='outline'>{submission.status.replace('_', ' ')}</Badge>
                    <Badge
                        variant='secondary'
                        className={priorityColors[submission.priority]}
                    >
                        {submission.priority}
                    </Badge>
                    <span className='text-sm text-muted-foreground ml-auto'>{submission.ageInDays} days old</span>
                </div>

                {/* Data Completeness */}
                <div className='space-y-2'>
                    <div className='flex justify-between text-sm'>
                        <span>Data Completeness</span>
                        <span>{submission.dataCompleteness}%</span>
                    </div>
                    <Progress
                        value={submission.dataCompleteness}
                        className='h-2'
                    />
                </div>

                {/* Premium Indication */}
                {submission.premiumIndication && (
                    <div className='text-sm'>
                        <span className='text-muted-foreground'>Premium Range: </span>
                        <span className='font-medium'>
                            ${submission.premiumIndication.min.toLocaleString()} - $
                            {submission.premiumIndication.max.toLocaleString()}
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export const MyQueue = () => {
    const {
        data: submissions,
        isLoading,
        error
    } = useQuery({
        queryKey: ['dashboard', 'my-queue'],
        queryFn: getMyQueue
    });

    if (error) {
        return (
            <Card>
                <CardContent className='flex items-center justify-center h-32'>
                    <p className='text-muted-foreground'>Failed to load submissions</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <CardTitle>My Queue</CardTitle>
                    <Link to='/submissions'>
                        <Button
                            variant='outline'
                            size='sm'
                        >
                            View All
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className='space-y-4'>
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div
                                key={i}
                                className='space-y-3'
                            >
                                <Skeleton className='h-6 w-3/4' />
                                <Skeleton className='h-4 w-1/2' />
                                <Skeleton className='h-16 w-full' />
                            </div>
                        ))}
                    </div>
                ) : submissions?.length === 0 ? (
                    <div className='text-center py-8'>
                        <p className='text-muted-foreground'>No submissions in your queue</p>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {submissions?.slice(0, 6).map(submission => (
                            <SubmissionCard
                                key={submission.id}
                                submission={submission}
                            />
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
