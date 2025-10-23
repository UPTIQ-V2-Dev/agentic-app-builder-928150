import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUIStore } from '@/stores/useUIStore';
import { cn } from '@/lib/utils';

const SLABadge = () => {
    const slaStatus = 'ON_TIME'; // This would come from API
    const hoursRemaining = 4.5;

    const badgeColor = {
        ON_TIME: 'bg-green-500',
        AT_RISK: 'bg-yellow-500',
        OVERDUE: 'bg-red-500'
    }[slaStatus];

    return (
        <Badge
            variant='secondary'
            className={cn('text-white', badgeColor)}
        >
            SLA: {hoursRemaining}h
        </Badge>
    );
};

const ProductSwitcher = () => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant='ghost'
                    className='gap-2'
                >
                    <span className='font-semibold'>Property & Casualty</span>
                    <ChevronDown className='h-4 w-4' />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start'>
                <DropdownMenuLabel>Switch Product</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Property & Casualty</DropdownMenuItem>
                <DropdownMenuItem>Workers' Compensation</DropdownMenuItem>
                <DropdownMenuItem>Cyber Insurance</DropdownMenuItem>
                <DropdownMenuItem>Directors & Officers</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

const NotificationCenter = () => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant='ghost'
                    size='sm'
                    className='relative'
                >
                    <Bell className='h-5 w-5' />
                    <Badge
                        variant='destructive'
                        className='absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0'
                    >
                        3
                    </Badge>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align='end'
                className='w-80'
            >
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className='flex-col items-start p-4'>
                    <div className='font-medium'>SLA Alert</div>
                    <div className='text-sm text-muted-foreground'>
                        Submission ABC-123 approaching SLA deadline (2 hours remaining)
                    </div>
                    <div className='text-xs text-muted-foreground mt-1'>5 minutes ago</div>
                </DropdownMenuItem>
                <DropdownMenuItem className='flex-col items-start p-4'>
                    <div className='font-medium'>New RFI Response</div>
                    <div className='text-sm text-muted-foreground'>Broker responded to missing documents request</div>
                    <div className='text-xs text-muted-foreground mt-1'>1 hour ago</div>
                </DropdownMenuItem>
                <DropdownMenuItem className='flex-col items-start p-4'>
                    <div className='font-medium'>Approval Required</div>
                    <div className='text-sm text-muted-foreground'>
                        Exception approval needed for high TIV submission
                    </div>
                    <div className='text-xs text-muted-foreground mt-1'>2 hours ago</div>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

const UserMenu = () => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant='ghost'
                    className='gap-2'
                >
                    <Avatar className='h-8 w-8'>
                        <AvatarImage
                            src='/avatars/user.jpg'
                            alt='User'
                        />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col items-start'>
                        <span className='text-sm font-medium'>John Doe</span>
                        <span className='text-xs text-muted-foreground'>Senior Underwriter</span>
                    </div>
                    <ChevronDown className='h-4 w-4' />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                <DropdownMenuItem>Preferences</DropdownMenuItem>
                <DropdownMenuItem>Keyboard Shortcuts</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className='text-destructive'>Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export const TopBar = () => {
    const { toggleSidebar, isMobile } = useUIStore();

    return (
        <header className='h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 flex items-center justify-between'>
            {/* Left Side */}
            <div className='flex items-center gap-4'>
                {isMobile && (
                    <Button
                        variant='ghost'
                        size='sm'
                        onClick={toggleSidebar}
                    >
                        <Menu className='h-5 w-5' />
                    </Button>
                )}

                <ProductSwitcher />

                <div className='relative'>
                    <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                    <Input
                        placeholder='Search submissions, companies, or policies...'
                        className='w-80 pl-10'
                    />
                </div>
            </div>

            {/* Right Side */}
            <div className='flex items-center gap-4'>
                <SLABadge />
                <NotificationCenter />
                <UserMenu />
            </div>
        </header>
    );
};
