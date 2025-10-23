import { useState } from 'react';
import {
    Bot,
    MessageCircleQuestion,
    Play,
    Eye,
    ChevronRight,
    ChevronLeft,
    Send,
    Sparkles,
    AlertTriangle,
    Info,
    CheckCircle,
    X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useUIStore } from '@/stores/useUIStore';
import { cn } from '@/lib/utils';
import type { CoPilotInsight, CoPilotMode } from '@/types/underwriting';

const mockInsights: CoPilotInsight[] = [
    {
        id: '1',
        type: 'INSIGHT',
        title: 'Loss Frequency Spike',
        body: 'Frequency increased 35% YoY; driven by slip-and-fall at site B.',
        severity: 'WARNING',
        links: [{ label: 'Open Loss Runs', target: 'tab:lossruns' }],
        createdAt: '2024-01-15T10:30:00Z'
    },
    {
        id: '2',
        type: 'TASK',
        title: 'Missing COPE Data',
        body: 'Buildings with TIV > $5M missing construction/occupancy details.',
        severity: 'CRITICAL',
        createdAt: '2024-01-15T09:15:00Z'
    },
    {
        id: '3',
        type: 'FIXUP',
        title: 'Revenue Normalization',
        body: 'Adjust 2022 revenue to latest fiscal year basis (+12%).',
        severity: 'INFO',
        createdAt: '2024-01-15T08:45:00Z'
    }
];

const CoPilotCard = ({ insight }: { insight: CoPilotInsight }) => {
    const iconMap = {
        INFO: Info,
        WARNING: AlertTriangle,
        CRITICAL: AlertTriangle
    };

    const colorMap = {
        INFO: 'text-blue-500',
        WARNING: 'text-yellow-500',
        CRITICAL: 'text-red-500'
    };

    const Icon = iconMap[insight.severity];

    return (
        <Card className='mb-4'>
            <CardHeader className='pb-3'>
                <CardTitle className='text-sm flex items-center gap-2'>
                    <Icon className={cn('h-4 w-4', colorMap[insight.severity])} />
                    {insight.title}
                </CardTitle>
            </CardHeader>
            <CardContent className='pt-0'>
                <p className='text-sm text-muted-foreground mb-3'>{insight.body}</p>
                {insight.links && (
                    <div className='flex flex-wrap gap-2'>
                        {insight.links.map((link, index) => (
                            <Button
                                key={index}
                                variant='outline'
                                size='sm'
                                className='h-7 text-xs'
                            >
                                {link.label}
                            </Button>
                        ))}
                    </div>
                )}
                {insight.type === 'TASK' && (
                    <div className='flex gap-2 mt-3'>
                        <Button
                            size='sm'
                            className='h-7 text-xs'
                        >
                            <CheckCircle className='h-3 w-3 mr-1' />
                            Accept
                        </Button>
                        <Button
                            size='sm'
                            variant='outline'
                            className='h-7 text-xs'
                        >
                            <X className='h-3 w-3 mr-1' />
                            Dismiss
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

const AskMode = () => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = () => {
        if (!prompt.trim()) return;
        console.log('Submitting prompt:', prompt);
        setPrompt('');
    };

    const suggestedPrompts = [
        "What's the insured's total TIV?",
        'Summarize notable loss trends last 5 yrs',
        'Explain the appetite outcome in 3 bullets',
        'What blockers prevent quote issuance?'
    ];

    return (
        <div className='space-y-4'>
            <div className='space-y-2'>
                <Textarea
                    placeholder='Ask about this submission...'
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    className='min-h-20'
                />
                <Button
                    onClick={handleSubmit}
                    size='sm'
                    className='w-full gap-2'
                    disabled={!prompt.trim()}
                >
                    <Send className='h-4 w-4' />
                    Ask Co-Pilot
                </Button>
            </div>

            <div className='space-y-2'>
                <h4 className='text-sm font-medium'>Suggested Questions</h4>
                {suggestedPrompts.map((suggestion, index) => (
                    <Button
                        key={index}
                        variant='ghost'
                        size='sm'
                        className='w-full justify-start h-auto p-2 text-left text-xs'
                        onClick={() => setPrompt(suggestion)}
                    >
                        <Sparkles className='h-3 w-3 mr-2 flex-shrink-0' />
                        {suggestion}
                    </Button>
                ))}
            </div>
        </div>
    );
};

const ActMode = () => {
    const actions = [
        {
            title: 'Extract SOV Data',
            description: 'Extract SOV from uploaded files and normalize',
            category: 'Data Processing'
        },
        {
            title: 'Generate RFI',
            description: 'Create RFI for missing sprinkler info',
            category: 'Communication'
        },
        {
            title: 'Auto-tag Submissions',
            description: 'Tag all subs with missing COPE data',
            category: 'Organization'
        },
        {
            title: 'Draft Proposal',
            description: 'Create proposal letter at reading grade 8',
            category: 'Documentation'
        }
    ];

    return (
        <div className='space-y-3'>
            {actions.map((action, index) => (
                <Card
                    key={index}
                    className='cursor-pointer hover:bg-muted/50 transition-colors'
                >
                    <CardContent className='p-3'>
                        <div className='flex items-start justify-between mb-2'>
                            <h4 className='text-sm font-medium'>{action.title}</h4>
                            <Button
                                size='sm'
                                variant='ghost'
                                className='h-6 w-6 p-0'
                            >
                                <Play className='h-3 w-3' />
                            </Button>
                        </div>
                        <p className='text-xs text-muted-foreground mb-2'>{action.description}</p>
                        <Badge
                            variant='secondary'
                            className='text-xs'
                        >
                            {action.category}
                        </Badge>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

const ReviewMode = () => {
    const changes = [
        {
            field: 'locations[3].tiv',
            oldValue: null,
            newValue: '$12,500,000',
            confidence: 0.93,
            source: 'SOV_plant3.xlsx, Page 4, Table 2'
        },
        {
            field: 'operations.revenue',
            oldValue: '$45,000,000',
            newValue: '$50,400,000',
            confidence: 0.87,
            source: 'Financial_Statement.pdf, Page 2'
        }
    ];

    return (
        <div className='space-y-3'>
            <div className='flex justify-between items-center'>
                <h4 className='text-sm font-medium'>Proposed Changes</h4>
                <div className='flex gap-2'>
                    <Button
                        size='sm'
                        className='h-7 text-xs'
                    >
                        Accept All
                    </Button>
                    <Button
                        size='sm'
                        variant='outline'
                        className='h-7 text-xs'
                    >
                        Reject All
                    </Button>
                </div>
            </div>

            {changes.map((change, index) => (
                <Card key={index}>
                    <CardContent className='p-3'>
                        <div className='flex justify-between items-start mb-2'>
                            <h5 className='text-sm font-mono'>{change.field}</h5>
                            <Badge
                                variant={change.confidence > 0.9 ? 'default' : 'secondary'}
                                className='text-xs'
                            >
                                {Math.round(change.confidence * 100)}%
                            </Badge>
                        </div>

                        <div className='space-y-2 text-xs'>
                            <div className='flex justify-between'>
                                <span className='text-muted-foreground'>Old:</span>
                                <span className='line-through'>{change.oldValue || 'null'}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-muted-foreground'>New:</span>
                                <span className='font-medium text-green-600'>{change.newValue}</span>
                            </div>
                        </div>

                        <p className='text-xs text-muted-foreground mt-2'>Source: {change.source}</p>

                        <div className='flex gap-2 mt-3'>
                            <Button
                                size='sm'
                                className='h-6 text-xs flex-1'
                            >
                                Accept
                            </Button>
                            <Button
                                size='sm'
                                variant='outline'
                                className='h-6 text-xs flex-1'
                            >
                                Reject
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export const CoPilotRail = () => {
    const { isCoPilotCollapsed, toggleCoPilot, coPilotMode, setCoPilotMode } = useUIStore();

    if (isCoPilotCollapsed) {
        return (
            <div className='fixed right-0 top-16 h-[calc(100vh-4rem)] w-14 bg-background border-l flex flex-col items-center pt-4 space-y-3'>
                <Button
                    variant='ghost'
                    size='sm'
                    onClick={toggleCoPilot}
                    className='w-10 h-10 p-0'
                >
                    <ChevronLeft className='h-4 w-4' />
                </Button>

                <Button
                    variant='ghost'
                    size='sm'
                    className='w-10 h-10 p-0'
                >
                    <Bot className='h-5 w-5' />
                </Button>

                <div className='flex flex-col space-y-2'>
                    <Button
                        variant={coPilotMode === 'ASK' ? 'default' : 'ghost'}
                        size='sm'
                        className='w-10 h-10 p-0'
                        onClick={() => setCoPilotMode('ASK')}
                    >
                        <MessageCircleQuestion className='h-4 w-4' />
                    </Button>
                    <Button
                        variant={coPilotMode === 'ACT' ? 'default' : 'ghost'}
                        size='sm'
                        className='w-10 h-10 p-0'
                        onClick={() => setCoPilotMode('ACT')}
                    >
                        <Play className='h-4 w-4' />
                    </Button>
                    <Button
                        variant={coPilotMode === 'REVIEW' ? 'default' : 'ghost'}
                        size='sm'
                        className='w-10 h-10 p-0'
                        onClick={() => setCoPilotMode('REVIEW')}
                    >
                        <Eye className='h-4 w-4' />
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className='fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-background border-l flex flex-col'>
            {/* Header */}
            <div className='flex items-center justify-between p-4 border-b'>
                <div className='flex items-center gap-2'>
                    <Bot className='h-5 w-5 text-primary' />
                    <h2 className='font-semibold'>AI Co-Pilot</h2>
                </div>
                <Button
                    variant='ghost'
                    size='sm'
                    onClick={toggleCoPilot}
                    className='h-8 w-8 p-0'
                >
                    <ChevronRight className='h-4 w-4' />
                </Button>
            </div>

            {/* Content */}
            <div className='flex-1 flex flex-col'>
                <Tabs
                    value={coPilotMode.toLowerCase()}
                    onValueChange={value => setCoPilotMode(value.toUpperCase() as CoPilotMode)}
                    className='flex-1 flex flex-col'
                >
                    <TabsList className='grid w-full grid-cols-3 m-4 mb-0'>
                        <TabsTrigger
                            value='ask'
                            className='gap-2'
                        >
                            <MessageCircleQuestion className='h-4 w-4' />
                            Ask
                        </TabsTrigger>
                        <TabsTrigger
                            value='act'
                            className='gap-2'
                        >
                            <Play className='h-4 w-4' />
                            Act
                        </TabsTrigger>
                        <TabsTrigger
                            value='review'
                            className='gap-2'
                        >
                            <Eye className='h-4 w-4' />
                            Review
                        </TabsTrigger>
                    </TabsList>

                    <ScrollArea className='flex-1'>
                        <div className='p-4'>
                            <TabsContent
                                value='ask'
                                className='mt-0'
                            >
                                <AskMode />
                            </TabsContent>

                            <TabsContent
                                value='act'
                                className='mt-0'
                            >
                                <ActMode />
                            </TabsContent>

                            <TabsContent
                                value='review'
                                className='mt-0'
                            >
                                <ReviewMode />
                            </TabsContent>
                        </div>
                    </ScrollArea>
                </Tabs>

                {/* Insights Section */}
                <div className='border-t p-4'>
                    <h3 className='text-sm font-medium mb-3'>Recent Insights</h3>
                    <ScrollArea className='h-60'>
                        {mockInsights.map(insight => (
                            <CoPilotCard
                                key={insight.id}
                                insight={insight}
                            />
                        ))}
                    </ScrollArea>
                </div>
            </div>
        </div>
    );
};
