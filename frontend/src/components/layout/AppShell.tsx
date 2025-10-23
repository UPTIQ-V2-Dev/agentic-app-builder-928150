import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar';
import { LeftNav } from './LeftNav';
import { CoPilotRail } from './CoPilotRail';
import { useUIStore } from '@/stores/useUIStore';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export const AppShell = () => {
    const { isSidebarCollapsed, isCoPilotCollapsed, isMobile, setIsMobile } = useUIStore();
    const mobile = useIsMobile();

    useEffect(() => {
        setIsMobile(mobile);
    }, [mobile, setIsMobile]);

    return (
        <div className='h-screen w-screen flex flex-col bg-background'>
            {/* Top Bar */}
            <TopBar />

            {/* Main Content Area */}
            <div className='flex-1 flex overflow-hidden'>
                {/* Left Navigation */}
                <LeftNav />

                {/* Main Content */}
                <main
                    className={cn(
                        'flex-1 flex flex-col overflow-hidden transition-all duration-300',
                        !isMobile && isSidebarCollapsed && 'ml-16',
                        !isMobile && !isSidebarCollapsed && 'ml-64'
                    )}
                >
                    <div className='flex-1 flex overflow-hidden'>
                        {/* Page Content */}
                        <div
                            className={cn(
                                'flex-1 overflow-auto transition-all duration-300',
                                !isCoPilotCollapsed && 'mr-80'
                            )}
                        >
                            <Outlet />
                        </div>

                        {/* Co-Pilot Rail */}
                        <CoPilotRail />
                    </div>
                </main>
            </div>
        </div>
    );
};
