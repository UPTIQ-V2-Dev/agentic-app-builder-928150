import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Briefcase,
    CheckCircle,
    FileText as FileTemplate,
    BarChart3,
    Settings,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUIStore } from '@/stores/useUIStore';
import { cn } from '@/lib/utils';

interface NavItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    path: string;
    badge?: string | number;
}

const navItems: NavItem[] = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
        path: '/dashboard'
    },
    {
        id: 'submissions',
        label: 'Submissions',
        icon: FileText,
        path: '/submissions',
        badge: 24
    },
    {
        id: 'workspace',
        label: 'Workspace',
        icon: Briefcase,
        path: '/workspace'
    },
    {
        id: 'approvals',
        label: 'Approvals',
        icon: CheckCircle,
        path: '/approvals',
        badge: 5
    },
    {
        id: 'templates',
        label: 'Templates',
        icon: FileTemplate,
        path: '/templates'
    },
    {
        id: 'analytics',
        label: 'Analytics',
        icon: BarChart3,
        path: '/analytics'
    },
    {
        id: 'admin',
        label: 'Admin',
        icon: Settings,
        path: '/admin'
    }
];

const NavItemComponent = ({ item, isCollapsed }: { item: NavItem; isCollapsed: boolean }) => {
    const location = useLocation();
    const isActive = location.pathname.startsWith(item.path);

    const content = (
        <>
            <item.icon className={cn('h-5 w-5', isActive && 'text-primary')} />
            {!isCollapsed && (
                <>
                    <span className={cn('flex-1 text-left', isActive && 'text-primary font-medium')}>{item.label}</span>
                    {item.badge && (
                        <Badge
                            variant={isActive ? 'default' : 'secondary'}
                            className='ml-auto'
                        >
                            {item.badge}
                        </Badge>
                    )}
                </>
            )}
        </>
    );

    if (isCollapsed && item.badge) {
        return (
            <div className='relative'>
                <Link to={item.path}>
                    <Button
                        variant={isActive ? 'secondary' : 'ghost'}
                        size='sm'
                        className={cn('w-full justify-start gap-3 h-10', isCollapsed && 'justify-center px-2')}
                    >
                        {content}
                    </Button>
                </Link>
                <Badge
                    variant='destructive'
                    className='absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0'
                >
                    {item.badge}
                </Badge>
            </div>
        );
    }

    return (
        <Link to={item.path}>
            <Button
                variant={isActive ? 'secondary' : 'ghost'}
                size='sm'
                className={cn('w-full justify-start gap-3 h-10', isCollapsed && 'justify-center px-2')}
            >
                {content}
            </Button>
        </Link>
    );
};

export const LeftNav = () => {
    const { isSidebarCollapsed, toggleSidebar, isMobile } = useUIStore();

    return (
        <>
            {/* Mobile Overlay */}
            {isMobile && !isSidebarCollapsed && (
                <div
                    className='fixed inset-0 bg-black/50 z-40'
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <nav
                className={cn(
                    'fixed left-0 top-16 h-[calc(100vh-4rem)] bg-background border-r transition-all duration-300 z-50',
                    isMobile
                        ? isSidebarCollapsed
                            ? '-translate-x-full w-64'
                            : 'translate-x-0 w-64'
                        : isSidebarCollapsed
                          ? 'w-16'
                          : 'w-64'
                )}
            >
                <div className='flex flex-col h-full'>
                    {/* Navigation Items */}
                    <div className='flex-1 p-4 space-y-2'>
                        {navItems.map(item => (
                            <NavItemComponent
                                key={item.id}
                                item={item}
                                isCollapsed={isSidebarCollapsed && !isMobile}
                            />
                        ))}
                    </div>

                    {/* Collapse Toggle (Desktop only) */}
                    {!isMobile && (
                        <div className='p-4 border-t'>
                            <Button
                                variant='ghost'
                                size='sm'
                                onClick={toggleSidebar}
                                className={cn('w-full gap-3', isSidebarCollapsed && 'justify-center px-2')}
                            >
                                {isSidebarCollapsed ? (
                                    <ChevronRight className='h-4 w-4' />
                                ) : (
                                    <>
                                        <ChevronLeft className='h-4 w-4' />
                                        <span className='flex-1 text-left'>Collapse</span>
                                    </>
                                )}
                            </Button>
                        </div>
                    )}
                </div>
            </nav>
        </>
    );
};
